from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from typing import Optional
from datetime import datetime, date, timedelta

from database import get_db
from models import User, Sport, Court, Reservation, CheckIn, Announcement
from schemas import (
    UserResponse, UserUpdate, UserListResponse,
    DashboardStats, AnnouncementCreate, AnnouncementResponse,
)
from auth import get_admin_user

router = APIRouter(prefix="/api/admin", tags=["Admin"])


# --- Dashboard Stats ---
@router.get("/dashboard", response_model=DashboardStats)
def get_dashboard_stats(
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    today = date.today()

    total_users = db.query(User).count()
    total_reservations = db.query(Reservation).count()
    total_revenue = db.query(func.sum(Reservation.total_price)).filter(
        Reservation.status.in_(["confirmed", "checked_in", "completed"])
    ).scalar() or 0
    active_courts = db.query(Court).filter(Court.is_available == True).count()
    today_reservations = db.query(Reservation).filter(
        func.date(Reservation.reservation_date) == today
    ).count()
    pending_checkins = db.query(Reservation).filter(
        Reservation.status == "confirmed",
        func.date(Reservation.reservation_date) == today,
    ).count()

    # Recent reservations
    recent = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
    ).order_by(Reservation.created_at.desc()).limit(5).all()

    # Popular sports
    popular = db.query(
        Sport.name,
        func.count(Reservation.id).label("count")
    ).join(Reservation).group_by(Sport.id).order_by(func.count(Reservation.id).desc()).limit(5).all()

    return DashboardStats(
        total_users=total_users,
        total_reservations=total_reservations,
        total_revenue=total_revenue,
        active_courts=active_courts,
        today_reservations=today_reservations,
        pending_checkins=pending_checkins,
        recent_reservations=recent,
        popular_sports=[{"name": s.name, "count": s.count} for s in popular],
    )


# --- User Management ---
@router.get("/users", response_model=UserListResponse)
def list_users(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    role: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    query = db.query(User)
    if role:
        query = query.filter(User.role == role)
    if search:
        query = query.filter(
            (User.full_name.ilike(f"%{search}%")) |
            (User.email.ilike(f"%{search}%")) |
            (User.username.ilike(f"%{search}%"))
        )
    total = query.count()
    users = query.order_by(User.created_at.desc()).offset((page - 1) * limit).limit(limit).all()
    return UserListResponse(users=users, total=total)


@router.put("/users/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    user_data: UserUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    for key, value in user_data.model_dump(exclude_unset=True).items():
        setattr(user, key, value)
    db.commit()
    db.refresh(user)
    return user


@router.put("/users/{user_id}/role")
def change_user_role(
    user_id: int,
    new_role: str,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    if new_role not in ["admin", "attendant", "customer"]:
        raise HTTPException(status_code=400, detail="Invalid role")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.role = new_role
    db.commit()
    return {"message": f"User role changed to {new_role}"}


@router.delete("/users/{user_id}")
def deactivate_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    if user_id == admin.id:
        raise HTTPException(status_code=400, detail="Cannot deactivate yourself")
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.is_active = False
    db.commit()
    return {"message": "User deactivated"}


# --- Announcements ---
@router.get("/announcements", response_model=list[AnnouncementResponse])
def list_announcements(db: Session = Depends(get_db)):
    return db.query(Announcement).order_by(Announcement.created_at.desc()).all()


@router.post("/announcements", response_model=AnnouncementResponse)
def create_announcement(
    data: AnnouncementCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    announcement = Announcement(**data.model_dump(), created_by=admin.id)
    db.add(announcement)
    db.commit()
    db.refresh(announcement)
    return announcement


@router.delete("/announcements/{announcement_id}")
def delete_announcement(
    announcement_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    announcement = db.query(Announcement).filter(Announcement.id == announcement_id).first()
    if not announcement:
        raise HTTPException(status_code=404, detail="Announcement not found")
    db.delete(announcement)
    db.commit()
    return {"message": "Announcement deleted"}

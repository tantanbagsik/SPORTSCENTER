from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from sqlalchemy import func
from typing import Optional
from datetime import datetime, date, time

from database import get_db
from models import Reservation, Sport, Court, User, ReservationStatus, CheckIn
from schemas import (
    ReservationCreate, ReservationUpdate, ReservationResponse,
    ReservationListResponse,
)
from auth import get_current_user, get_admin_user, get_attendant_or_admin
from email_utils import send_reservation_email

router = APIRouter(prefix="/api/reservations", tags=["Reservations"])


@router.get("", response_model=ReservationListResponse)
def list_reservations(
    status: Optional[str] = None,
    sport_id: Optional[int] = None,
    date_from: Optional[date] = None,
    date_to: Optional[date] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    )

    # Customers see only their own reservations
    if current_user.role == "customer":
        query = query.filter(Reservation.user_id == current_user.id)

    if status:
        query = query.filter(Reservation.status == status)
    if sport_id:
        query = query.filter(Reservation.sport_id == sport_id)
    if date_from:
        query = query.filter(func.date(Reservation.reservation_date) >= date_from)
    if date_to:
        query = query.filter(func.date(Reservation.reservation_date) <= date_to)

    total = query.count()
    reservations = query.order_by(Reservation.created_at.desc()).offset((page - 1) * limit).limit(limit).all()

    return ReservationListResponse(
        reservations=[
            ReservationResponse(
                id=r.id,
                user_id=r.user_id,
                sport_id=r.sport_id,
                court_id=r.court_id,
                reservation_date=r.reservation_date,
                start_time=r.start_time.strftime("%H:%M") if r.start_time else None,
                end_time=r.end_time.strftime("%H:%M") if r.end_time else None,
                duration_hours=r.duration_hours,
                total_price=r.total_price,
                status=r.status,
                notes=r.notes,
                created_at=r.created_at,
                user=r.user,
                sport=r.sport,
                court=r.court,
            )
            for r in reservations
        ],
        total=total,
    )


@router.get("/my", response_model=ReservationListResponse)
def my_reservations(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    query = db.query(Reservation).options(
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    ).filter(Reservation.user_id == current_user.id)

    total = query.count()
    reservations = query.order_by(Reservation.created_at.desc()).offset((page - 1) * limit).limit(limit).all()

    return ReservationListResponse(
        reservations=[
            ReservationResponse(
                id=r.id,
                user_id=r.user_id,
                sport_id=r.sport_id,
                court_id=r.court_id,
                reservation_date=r.reservation_date,
                start_time=r.start_time.strftime("%H:%M") if r.start_time else None,
                end_time=r.end_time.strftime("%H:%M") if r.end_time else None,
                duration_hours=r.duration_hours,
                total_price=r.total_price,
                status=r.status,
                notes=r.notes,
                created_at=r.created_at,
                user=None,
                sport=r.sport,
                court=r.court,
            )
            for r in reservations
        ],
        total=total,
    )


@router.get("/{reservation_id}", response_model=ReservationResponse)
def get_reservation(
    reservation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    reservation = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    ).filter(Reservation.id == reservation_id).first()

    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if current_user.role == "customer" and reservation.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")

    return ReservationResponse(
        id=reservation.id,
        user_id=reservation.user_id,
        sport_id=reservation.sport_id,
        court_id=reservation.court_id,
        reservation_date=reservation.reservation_date,
        start_time=reservation.start_time.strftime("%H:%M") if reservation.start_time else None,
        end_time=reservation.end_time.strftime("%H:%M") if reservation.end_time else None,
        duration_hours=reservation.duration_hours,
        total_price=reservation.total_price,
        status=reservation.status,
        notes=reservation.notes,
        created_at=reservation.created_at,
        user=reservation.user,
        sport=reservation.sport,
        court=reservation.court,
    )


@router.post("", response_model=ReservationResponse)
def create_reservation(
    res_data: ReservationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    sport = db.query(Sport).filter(Sport.id == res_data.sport_id).first()
    if not sport:
        raise HTTPException(status_code=404, detail="Sport not found")

    # Parse time
    start_time_obj = datetime.strptime(res_data.start_time, "%H:%M").time()
    end_hour = start_time_obj.hour + int(res_data.duration_hours)
    end_time_obj = time(min(end_hour, 23), start_time_obj.minute)

    total_price = sport.price_per_hour * res_data.duration_hours

    reservation = Reservation(
        user_id=current_user.id,
        sport_id=res_data.sport_id,
        court_id=res_data.court_id,
        reservation_date=datetime.combine(res_data.reservation_date, start_time_obj),
        start_time=start_time_obj,
        end_time=end_time_obj,
        duration_hours=res_data.duration_hours,
        total_price=total_price,
        status=ReservationStatus.PENDING.value,
        notes=res_data.notes,
    )
    db.add(reservation)
    db.commit()
    db.refresh(reservation)

    # Reload with relationships
    reservation = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    ).filter(Reservation.id == reservation.id).first()

    # Send email notification
    try:
        send_reservation_email({
            "id": reservation.id,
            "sport": reservation.sport.name if reservation.sport else "N/A",
            "court": reservation.court.name if reservation.court else "Not assigned",
            "date": reservation.reservation_date.strftime("%Y-%m-%d") if reservation.reservation_date else "N/A",
            "start_time": reservation.start_time.strftime("%H:%M") if reservation.start_time else "N/A",
            "end_time": reservation.end_time.strftime("%H:%M") if reservation.end_time else "N/A",
            "duration_hours": reservation.duration_hours,
            "total_price": reservation.total_price,
            "status": reservation.status,
            "customer_name": reservation.user.full_name if reservation.user else "N/A",
            "customer_email": reservation.user.email if reservation.user else "",
            "customer_phone": reservation.user.phone if reservation.user else "N/A",
            "notes": reservation.notes or "",
        })
    except Exception as e:
        print(f"Email notification failed: {e}")

    return ReservationResponse(
        id=reservation.id,
        user_id=reservation.user_id,
        sport_id=reservation.sport_id,
        court_id=reservation.court_id,
        reservation_date=reservation.reservation_date,
        start_time=reservation.start_time.strftime("%H:%M") if reservation.start_time else None,
        end_time=reservation.end_time.strftime("%H:%M") if reservation.end_time else None,
        duration_hours=reservation.duration_hours,
        total_price=reservation.total_price,
        status=reservation.status,
        notes=reservation.notes,
        created_at=reservation.created_at,
        user=reservation.user,
        sport=reservation.sport,
        court=reservation.court,
    )


@router.put("/{reservation_id}", response_model=ReservationResponse)
def update_reservation(
    reservation_id: int,
    res_data: ReservationUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_admin_user),
):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")

    if res_data.status:
        reservation.status = res_data.status
    if res_data.court_id:
        reservation.court_id = res_data.court_id
    if res_data.notes:
        reservation.notes = res_data.notes

    db.commit()
    db.refresh(reservation)
    return get_reservation(reservation_id, db, current_user)


@router.delete("/{reservation_id}")
def cancel_reservation(
    reservation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if current_user.role == "customer" and reservation.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Access denied")

    reservation.status = ReservationStatus.CANCELLED.value
    db.commit()
    return {"message": "Reservation cancelled successfully"}


@router.put("/{reservation_id}/confirm")
def confirm_reservation(
    reservation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_attendant_or_admin),
):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    reservation.status = ReservationStatus.CONFIRMED.value
    db.commit()
    return {"message": "Reservation confirmed"}

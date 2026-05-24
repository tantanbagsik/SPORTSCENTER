from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime, date

from database import get_db
from models import Announcement, Sport

router = APIRouter(prefix="/api/public", tags=["Public"])


@router.get("/announcements")
def get_announcements(db: Session = Depends(get_db)):
    return db.query(Announcement).filter(
        Announcement.is_published == True
    ).order_by(Announcement.created_at.desc()).all()


@router.get("/available-slots")
def get_available_slots(
    sport_id: int,
    date_str: str,
    db: Session = Depends(get_db),
):
    from sqlalchemy import func
    from models import Reservation

    try:
        query_date = datetime.strptime(date_str, "%Y-%m-%d").date()
    except ValueError:
        return {"error": "Invalid date format. Use YYYY-MM-DD"}

    sport = db.query(Sport).filter(Sport.id == sport_id).first()
    if not sport:
        return {"error": "Sport not found"}

    # Generate time slots (6 AM to 9 PM)
    all_slots = [f"{h:02d}:00" for h in range(6, 21)]

    # Get booked slots
    booked = db.query(Reservation.start_time).filter(
        Reservation.sport_id == sport_id,
        func.date(Reservation.reservation_date) == query_date,
        Reservation.status.in_(["pending", "confirmed", "checked_in"]),
    ).all()

    booked_times = {b[0].strftime("%H:%M") for b in booked if b[0]}
    available = [s for s in all_slots if s not in booked_times]

    return {
        "sport": sport.name,
        "date": date_str,
        "available_slots": available,
        "booked_slots": list(booked_times),
        "price_per_hour": sport.price_per_hour,
    }

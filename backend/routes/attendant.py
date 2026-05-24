from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session, joinedload
from datetime import datetime, date

from database import get_db
from models import Reservation, CheckIn, User, ReservationStatus
from schemas import CheckInResponse, CheckInCreate
from auth import get_attendant_or_admin, get_current_user

router = APIRouter(prefix="/api/attendant", tags=["Attendant"])


@router.get("/today-reservations")
def get_today_reservations(
    status: str = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_attendant_or_admin),
):
    today = date.today()
    query = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    ).filter(
        Reservation.reservation_date >= datetime(today.year, today.month, today.day),
        Reservation.reservation_date < datetime(today.year, today.month, today.day + 1),
    )
    if status:
        query = query.filter(Reservation.status == status)
    reservations = query.order_by(Reservation.start_time).all()

    return [
        {
            "id": r.id,
            "user_name": r.user.full_name if r.user else "N/A",
            "sport_name": r.sport.name if r.sport else "N/A",
            "court_name": r.court.name if r.court else "N/A",
            "start_time": r.start_time.strftime("%H:%M") if r.start_time else None,
            "end_time": r.end_time.strftime("%H:%M") if r.end_time else None,
            "status": r.status,
            "duration_hours": r.duration_hours,
            "total_price": r.total_price,
        }
        for r in reservations
    ]


@router.post("/check-in", response_model=CheckInResponse)
def check_in(
    data: CheckInCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_attendant_or_admin),
):
    reservation = db.query(Reservation).options(
        joinedload(Reservation.user),
        joinedload(Reservation.sport),
        joinedload(Reservation.court),
    ).filter(Reservation.id == data.reservation_id).first()

    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if reservation.status not in ["confirmed", "pending"]:
        raise HTTPException(status_code=400, detail="Reservation cannot be checked in")

    # Create check-in
    check_in = CheckIn(
        reservation_id=data.reservation_id,
        attendant_id=current_user.id,
        notes=data.notes,
    )
    reservation.status = ReservationStatus.CHECKED_IN.value
    db.add(check_in)
    db.commit()
    db.refresh(check_in)

    return CheckInResponse(
        id=check_in.id,
        reservation_id=check_in.reservation_id,
        attendant_id=check_in.attendant_id,
        checked_in_at=check_in.checked_in_at,
        checked_out_at=check_in.checked_out_at,
        notes=check_in.notes,
        reservation=reservation,
        attendant=current_user,
    )


@router.post("/check-out/{reservation_id}")
def check_out(
    reservation_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_attendant_or_admin),
):
    reservation = db.query(Reservation).filter(Reservation.id == reservation_id).first()
    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")
    if reservation.status != ReservationStatus.CHECKED_IN.value:
        raise HTTPException(status_code=400, detail="Reservation is not checked in")

    check_in = db.query(CheckIn).filter(
        CheckIn.reservation_id == reservation_id,
        CheckIn.checked_out_at.is_(None),
    ).first()
    if check_in:
        check_in.checked_out_at = datetime.utcnow()

    reservation.status = ReservationStatus.COMPLETED.value
    db.commit()
    return {"message": "Check-out successful", "reservation_id": reservation_id}

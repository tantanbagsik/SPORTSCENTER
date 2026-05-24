from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional, List

from database import get_db
from models import Sport, Court, User
from schemas import SportCreate, SportUpdate, SportResponse, CourtCreate, CourtResponse
from auth import get_current_user, get_admin_user

router = APIRouter(prefix="/api/sports", tags=["Sports"])


@router.get("", response_model=List[SportResponse])
def list_sports(
    category: Optional[str] = None,
    active_only: bool = True,
    db: Session = Depends(get_db),
):
    query = db.query(Sport)
    if active_only:
        query = query.filter(Sport.is_active == True)
    if category:
        query = query.filter(Sport.category == category)
    return query.all()


@router.get("/categories")
def get_categories(db: Session = Depends(get_db)):
    categories = db.query(Sport.category).filter(Sport.is_active == True).distinct().all()
    return [c[0] for c in categories if c[0]]


@router.get("/{sport_id}", response_model=SportResponse)
def get_sport(sport_id: int, db: Session = Depends(get_db)):
    sport = db.query(Sport).filter(Sport.id == sport_id).first()
    if not sport:
        raise HTTPException(status_code=404, detail="Sport not found")
    return sport


@router.post("", response_model=SportResponse)
def create_sport(
    sport_data: SportCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    sport = Sport(**sport_data.model_dump())
    db.add(sport)
    db.commit()
    db.refresh(sport)
    return sport


@router.put("/{sport_id}", response_model=SportResponse)
def update_sport(
    sport_id: int,
    sport_data: SportUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    sport = db.query(Sport).filter(Sport.id == sport_id).first()
    if not sport:
        raise HTTPException(status_code=404, detail="Sport not found")
    for key, value in sport_data.model_dump(exclude_unset=True).items():
        setattr(sport, key, value)
    db.commit()
    db.refresh(sport)
    return sport


@router.delete("/{sport_id}")
def delete_sport(
    sport_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    sport = db.query(Sport).filter(Sport.id == sport_id).first()
    if not sport:
        raise HTTPException(status_code=404, detail="Sport not found")
    sport.is_active = False
    db.commit()
    return {"message": "Sport deactivated successfully"}


# --- Courts ---
@router.get("/{sport_id}/courts", response_model=List[CourtResponse])
def list_courts(sport_id: int, db: Session = Depends(get_db)):
    return db.query(Court).filter(Court.sport_id == sport_id).all()


@router.post("/courts", response_model=CourtResponse)
def create_court(
    court_data: CourtCreate,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    court = Court(**court_data.model_dump())
    db.add(court)
    db.commit()
    db.refresh(court)
    return court


@router.delete("/courts/{court_id}")
def delete_court(
    court_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_admin_user),
):
    court = db.query(Court).filter(Court.id == court_id).first()
    if not court:
        raise HTTPException(status_code=404, detail="Court not found")
    db.delete(court)
    db.commit()
    return {"message": "Court deleted successfully"}

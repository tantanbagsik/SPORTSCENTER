from pydantic import BaseModel, EmailStr, field_validator
from typing import Optional, List
from datetime import datetime, time, date
from enum import Enum


# --- Auth Schemas ---
class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[str] = None


class LoginRequest(BaseModel):
    username: str
    password: str


# --- User Schemas ---
class UserCreate(BaseModel):
    email: str
    username: str
    password: str
    full_name: str
    phone: Optional[str] = None

    @field_validator("password")
    @classmethod
    def password_strength(cls, v):
        if len(v) < 6:
            raise ValueError("Password must be at least 6 characters")
        return v


class UserUpdate(BaseModel):
    full_name: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    is_active: Optional[bool] = None


class UserResponse(BaseModel):
    id: int
    email: str
    username: str
    full_name: str
    phone: Optional[str]
    role: str
    is_active: bool
    avatar_url: Optional[str]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


class UserListResponse(BaseModel):
    users: List[UserResponse]
    total: int


# --- Sport Schemas ---
class SportCreate(BaseModel):
    name: str
    description: Optional[str] = None
    category: Optional[str] = None
    price_per_hour: float
    capacity: Optional[str] = None
    image_url: Optional[str] = None
    icon: Optional[str] = None


class SportUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    price_per_hour: Optional[float] = None
    capacity: Optional[str] = None
    image_url: Optional[str] = None
    icon: Optional[str] = None
    is_active: Optional[bool] = None


class SportResponse(BaseModel):
    id: int
    name: str
    description: Optional[str]
    category: Optional[str]
    price_per_hour: float
    capacity: Optional[str]
    image_url: Optional[str]
    icon: Optional[str]
    is_active: bool
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


# --- Court Schemas ---
class CourtCreate(BaseModel):
    sport_id: int
    name: str
    description: Optional[str] = None


class CourtResponse(BaseModel):
    id: int
    sport_id: int
    name: str
    description: Optional[str]
    is_available: bool

    class Config:
        from_attributes = True


# --- Reservation Schemas ---
class ReservationCreate(BaseModel):
    sport_id: int
    court_id: Optional[int] = None
    reservation_date: date
    start_time: str
    duration_hours: float = 1
    notes: Optional[str] = None


class ReservationUpdate(BaseModel):
    status: Optional[str] = None
    court_id: Optional[int] = None
    notes: Optional[str] = None


class ReservationResponse(BaseModel):
    id: int
    user_id: int
    sport_id: int
    court_id: Optional[int]
    reservation_date: Optional[datetime]
    start_time: Optional[str]
    end_time: Optional[str]
    duration_hours: float
    total_price: float
    status: str
    notes: Optional[str]
    created_at: Optional[datetime]
    user: Optional[UserResponse]
    sport: Optional[SportResponse]
    court: Optional[CourtResponse]

    class Config:
        from_attributes = True


class ReservationListResponse(BaseModel):
    reservations: List[ReservationResponse]
    total: int


# --- Check-in Schemas ---
class CheckInResponse(BaseModel):
    id: int
    reservation_id: int
    attendant_id: int
    checked_in_at: Optional[datetime]
    checked_out_at: Optional[datetime]
    notes: Optional[str]
    reservation: Optional[ReservationResponse]
    attendant: Optional[UserResponse]

    class Config:
        from_attributes = True


class CheckInCreate(BaseModel):
    reservation_id: int
    notes: Optional[str] = None


# --- Payment Schemas ---
class PaymentResponse(BaseModel):
    id: int
    reservation_id: int
    amount: float
    payment_method: Optional[str]
    payment_status: str
    reference_number: Optional[str]
    paid_at: Optional[datetime]

    class Config:
        from_attributes = True


# --- Announcement Schemas ---
class AnnouncementCreate(BaseModel):
    title: str
    content: str


class AnnouncementResponse(BaseModel):
    id: int
    title: str
    content: str
    is_published: bool
    created_by: Optional[int]
    created_at: Optional[datetime]

    class Config:
        from_attributes = True


# --- Dashboard Stats ---
class DashboardStats(BaseModel):
    total_users: int
    total_reservations: int
    total_revenue: float
    active_courts: int
    today_reservations: int
    pending_checkins: int
    recent_reservations: List[ReservationResponse]
    popular_sports: List[dict]

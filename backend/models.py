from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, Enum, ForeignKey, Time
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import enum

from database import Base


class UserRole(str, enum.Enum):
    ADMIN = "admin"
    ATTENDANT = "attendant"
    CUSTOMER = "customer"


class ReservationStatus(str, enum.Enum):
    PENDING = "pending"
    CONFIRMED = "confirmed"
    CHECKED_IN = "checked_in"
    COMPLETED = "completed"
    CANCELLED = "cancelled"


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    username = Column(String(100), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    phone = Column(String(50))
    role = Column(String(20), default=UserRole.CUSTOMER.value)
    is_active = Column(Boolean, default=True)
    avatar_url = Column(String(500))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    reservations = relationship("Reservation", back_populates="user", cascade="all, delete-orphan")
    check_ins = relationship("CheckIn", back_populates="attendant")


class Sport(Base):
    __tablename__ = "sports"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    category = Column(String(50))
    price_per_hour = Column(Float, nullable=False)
    capacity = Column(String(50))
    image_url = Column(String(500))
    icon = Column(String(50))
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    courts = relationship("Court", back_populates="sport", cascade="all, delete-orphan")
    reservations = relationship("Reservation", back_populates="sport")


class Court(Base):
    __tablename__ = "courts"

    id = Column(Integer, primary_key=True, index=True)
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=False)
    name = Column(String(100), nullable=False)
    description = Column(Text)
    is_available = Column(Boolean, default=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    sport = relationship("Sport", back_populates="courts")
    reservations = relationship("Reservation", back_populates="court")


class Reservation(Base):
    __tablename__ = "reservations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=False)
    court_id = Column(Integer, ForeignKey("courts.id"), nullable=True)
    reservation_date = Column(DateTime, nullable=False)
    start_time = Column(Time, nullable=False)
    end_time = Column(Time, nullable=False)
    duration_hours = Column(Float, nullable=False)
    total_price = Column(Float, nullable=False)
    status = Column(String(20), default=ReservationStatus.PENDING.value)
    notes = Column(Text)
    special_requests = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    user = relationship("User", back_populates="reservations")
    sport = relationship("Sport", back_populates="reservations")
    court = relationship("Court", back_populates="reservations")
    check_in = relationship("CheckIn", back_populates="reservation", uselist=False)


class CheckIn(Base):
    __tablename__ = "check_ins"

    id = Column(Integer, primary_key=True, index=True)
    reservation_id = Column(Integer, ForeignKey("reservations.id"), nullable=False)
    attendant_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    checked_in_at = Column(DateTime(timezone=True), server_default=func.now())
    checked_out_at = Column(DateTime(timezone=True), nullable=True)
    notes = Column(Text)

    reservation = relationship("Reservation", back_populates="check_in")
    attendant = relationship("User", back_populates="check_ins")


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    reservation_id = Column(Integer, ForeignKey("reservations.id"), nullable=False)
    amount = Column(Float, nullable=False)
    payment_method = Column(String(50))
    payment_status = Column(String(20), default="pending")
    reference_number = Column(String(100), unique=True)
    paid_at = Column(DateTime(timezone=True), server_default=func.now())
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class WalkInGuest(Base):
    __tablename__ = "walk_in_guests"

    id = Column(Integer, primary_key=True, index=True)
    guest_name = Column(String(255), nullable=False)
    phone = Column(String(50))
    sport_id = Column(Integer, ForeignKey("sports.id"), nullable=False)
    court_id = Column(Integer, ForeignKey("courts.id"), nullable=True)
    price_per_hour = Column(Float, nullable=False)
    duration_hours = Column(Float, default=1)
    total_price = Column(Float, nullable=False)
    status = Column(String(20), default="active")
    registered_by = Column(Integer, ForeignKey("users.id"), nullable=False)
    checked_in_at = Column(DateTime(timezone=True), server_default=func.now())
    checked_out_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    sport = relationship("Sport")
    court = relationship("Court")
    registrar = relationship("User")


class Announcement(Base):
    __tablename__ = "announcements"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    is_published = Column(Boolean, default=True)
    created_by = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

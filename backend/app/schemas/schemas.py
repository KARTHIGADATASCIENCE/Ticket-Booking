from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# USER SCHEMAS
class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserLogin(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_superuser: bool
    created_at: datetime

    class Config:
        from_attributes = True

# TOKEN SCHEMA
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

# EVENT SCHEMAS
class EventBase(BaseModel):
    title: str
    description: Optional[str] = None
    date: datetime
    location: Optional[str] = None
    total_seats: int
    price: int  # in cents

class EventCreate(EventBase):
    pass

class EventResponse(EventBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# BOOKING SCHEMAS
class BookingCreate(BaseModel):
    event_id: int
    seat_number: str

class BookingResponse(BaseModel):
    id: int
    event_id: int
    user_id: int
    seat_id: int
    status: str
    booking_time: datetime

    class Config:
        from_attributes = True

# REPORT SCHEMAS
class EventReport(BaseModel):
    event_id: int
    title: str
    total_bookings: int
    available_seats: int

class SummaryReport(BaseModel):
    total_users: int
    total_events: int
    total_bookings: int
    event_wise_breakdown: List[EventReport]

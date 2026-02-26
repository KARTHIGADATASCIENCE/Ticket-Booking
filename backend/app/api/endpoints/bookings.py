from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.api import deps
from app.services import booking_service

router = APIRouter(prefix="/bookings", tags=["bookings"])

@router.post("/", response_model=schemas.BookingResponse)
def create_booking(
    booking_in: schemas.BookingCreate,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    """
    Book a ticket for an event.
    """
    return booking_service.book_ticket(db=db, booking_in=booking_in, user_id=current_user.id)

@router.get("/me", response_model=List[schemas.BookingResponse])
def read_my_bookings(
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_user),
):
    """
    Get current user's bookings.
    """
    return booking_service.get_user_bookings(db=db, user_id=current_user.id)

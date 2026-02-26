from sqlalchemy.orm import Session
from app.models.all_models import Booking, Seat, Event, User
from app import schemas
from app.core.redis_utils import redis_client
from app.services.email_service import send_booking_confirmation_email, send_admin_notification_email
from fastapi import HTTPException
import logging

logger = logging.getLogger(__name__)

def book_ticket(db: Session, booking_in: schemas.BookingCreate, user_id: int):
    # 1. Validate Event
    event = db.query(Event).filter(Event.id == booking_in.event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # 2. Find Seat
    seat = db.query(Seat).filter(
        Seat.event_id == booking_in.event_id,
        Seat.seat_number == booking_in.seat_number
    ).first()

    if not seat:
        raise HTTPException(status_code=404, detail="Seat not found")

    if seat.is_booked:
        raise HTTPException(status_code=400, detail="Seat already booked")

    # 3. Redis Seat Locking
    lock_key = f"lock:event:{event.id}:seat:{seat.seat_number}"
    identifier = "locked"
    
    # Try to acquire lock
    is_locked = redis_client.set(lock_key, identifier, nx=True, ex=30)
    
    if not is_locked:
        raise HTTPException(status_code=409, detail="Seat is currently being booked by another user. Please try again.")

    try:
        # Re-check is_booked (optimistic check again)
        db.refresh(seat)
        if seat.is_booked:
            raise HTTPException(status_code=400, detail="Seat already booked")

        booking = Booking(
            user_id=user_id,
            event_id=event.id,
            seat_id=seat.id,
            status="confirmed"
        )
        db.add(booking)
        
        seat.is_booked = True
        db.add(seat)
        
        db.commit()
        db.refresh(booking)

        # 5. Trigger Celery Tasks
        user = db.query(User).filter(User.id == user_id).first()
        
        # Use .delay() to send async
        send_booking_confirmation_email.delay(user.email, event.title, seat.seat_number)
        send_admin_notification_email.delay("admin@example.com", f"New booking ID {booking.id}")

        return booking

    except Exception as e:
        db.rollback()
        raise e
    finally:
        # Release Lock
        if redis_client.get(lock_key) == identifier:
            redis_client.delete(lock_key)

def get_user_bookings(db: Session, user_id: int):
    return db.query(Booking).filter(Booking.user_id == user_id).all()

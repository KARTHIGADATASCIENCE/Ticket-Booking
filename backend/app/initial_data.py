import logging

from app.db.session import SessionLocal
from app.core.security import get_password_hash
from app.models.all_models import User, Event, Seat
from datetime import datetime, timedelta

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def init():
    db = SessionLocal()
    # Check if user exists
    user = db.query(User).filter(User.email == "admin@example.com").first()
    if not user:
        user = User(
            email="admin@example.com",
            hashed_password=get_password_hash("password123"),
            is_active=True,
            is_superuser=True,
        )
        db.add(user)
        db.commit()
        logger.info("Superuser created")
    else:
        logger.info("Superuser already exists")
    
    # Create a dummy event for testing
    event = db.query(Event).filter(Event.title == "Grand Opening Concert").first()
    if not event:
        event = Event(
            title="Grand Opening Concert",
            description="A premium night with the world's best performers.",
            date=datetime.now() + timedelta(days=10),
            location="Luxe Arena, Las Vegas",
            total_seats=50,
            price=25000  # $250.00
        )
        db.add(event)
        db.commit()
        db.refresh(event)
        
        # Create seats
        rows = "ABCDE"
        for i in range(50):
            row = rows[i // 10]
            num = (i % 10) + 1
            seat = Seat(event_id=event.id, seat_number=f"{row}{num}")
            db.add(seat)
        db.commit()
        logger.info("Dummy event created")
    
    db.close()

if __name__ == "__main__":
    logger.info("Creating initial data")
    init()
    logger.info("Initial data created")

from sqlalchemy.orm import Session
from app.models.all_models import Event, Seat
from app import schemas
from typing import List, Optional

def create_event(db: Session, event_in: schemas.EventCreate) -> Event:
    db_event = Event(
        title=event_in.title,
        description=event_in.description,
        date=event_in.date,
        location=event_in.location,
        total_seats=event_in.total_seats,
        price=event_in.price,
    )
    db.add(db_event)
    db.commit()
    db.refresh(db_event)

    # Initialize seats
    seats = []
    # Simplified logic: 10 seats per row
    rows = "ABCDEFGHIJ"
    
    count = 0
    for i in range(event_in.total_seats):
        row_idx = (i // 10) % len(rows)
        row_char = rows[row_idx]
        seat_num = f"{row_char}{(i % 10) + 1}"
        
        new_seat = Seat(event_id=db_event.id, seat_number=seat_num)
        seats.append(new_seat)
        count += 1
    
    db.add_all(seats)
    db.commit()

    return db_event

def get_events(db: Session, skip: int = 0, limit: int = 100) -> List[Event]:
    return db.query(Event).offset(skip).limit(limit).all()

def get_event(db: Session, event_id: int) -> Optional[Event]:
    return db.query(Event).filter(Event.id == event_id).first()

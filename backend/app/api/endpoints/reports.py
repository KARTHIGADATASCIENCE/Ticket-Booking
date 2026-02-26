from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func
from app import models, schemas
from app.api import deps
from typing import Any

router = APIRouter(prefix="/reports", tags=["reports"])

@router.get("/summary", response_model=schemas.SummaryReport)
def get_summary_report(
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_superuser),
) -> Any:
    """
    Get a summary of the system stats (Superuser only).
    """
    total_users = db.query(models.User).count()
    total_events = db.query(models.Event).count()
    total_bookings = db.query(models.Booking).count()
    
    events = db.query(models.Event).all()
    event_wise = []
    
    for event in events:
        booked_count = db.query(models.Booking).filter(models.Booking.event_id == event.id).count()
        event_wise.append(
            schemas.EventReport(
                event_id=event.id,
                title=event.title,
                total_bookings=booked_count,
                available_seats=event.total_seats - booked_count
            )
        )
        
    return schemas.SummaryReport(
        total_users=total_users,
        total_events=total_events,
        total_bookings=total_bookings,
        event_wise_breakdown=event_wise
    )

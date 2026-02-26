from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app import schemas, models
from app.api import deps
from app.services import event_service

router = APIRouter(prefix="/events", tags=["events"])

@router.post("/", response_model=schemas.EventResponse)
def create_event(
    event_in: schemas.EventCreate,
    db: Session = Depends(deps.get_db),
    current_user: models.User = Depends(deps.get_current_active_superuser),
):
    """
    Create a new event (Superuser only).
    """
    return event_service.create_event(db=db, event_in=event_in)

@router.get("/", response_model=List[schemas.EventResponse])
def read_events(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(deps.get_db),
):
    """
    Retrieve all events.
    """
    return event_service.get_events(db, skip=skip, limit=limit)

@router.get("/{event_id}", response_model=schemas.EventResponse)
def read_event(
    event_id: int,
    db: Session = Depends(deps.get_db),
):
    """
    Get event by ID.
    """
    event = event_service.get_event(db, event_id=event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

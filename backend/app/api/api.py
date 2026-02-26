from fastapi import APIRouter
from app.api.endpoints import auth, users, events, bookings, reports

api_router = APIRouter()
api_router.include_router(auth.router, tags=["login"])
api_router.include_router(users.router, tags=["users"])
api_router.include_router(events.router, tags=["events"])
api_router.include_router(bookings.router, tags=["bookings"])
api_router.include_router(reports.router, tags=["reports"])

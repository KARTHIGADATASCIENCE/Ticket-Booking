# Ticket Booking Application

## Project Setup

This project uses Docker Compose to orchestrate:
- **Backend**: FastAPI (Python)
- **Frontend**: Next.js (React/TypeScript)
- **Database**: PostgreSQL
- **Cache/Queue**: Redis

## Prerequisites

- Docker Desktop installed and running.

## Running the Application

1. **Build and Start Services**:
   ```bash
   docker-compose up --build
   ```

2. **Initialize Database (First Run Only)**:
   In a separate terminal, run:
   ```bash
   # Generate initial migration
   docker-compose exec backend alembic revision --autogenerate -m "Initial migration"
   
   # Apply migration to DB
   docker-compose exec backend alembic upgrade head
   
   # Create initial superuser (admin@example.com / password123)
   docker-compose exec backend python app/initial_data.py
   ```

3. **Access the App**:
   - Backend API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)
   - Frontend: [http://localhost:3000](http://localhost:3000)

## Development

- Backend code is in `backend/`
- Frontend code is in `frontend/`
- Changes to code will automatically reload (hot-reload enabled).

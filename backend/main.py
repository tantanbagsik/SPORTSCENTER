import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import engine, Base
from routes import auth, sports, reservations, admin, attendant, public
from seed import seed_database

# Create tables
Base.metadata.create_all(bind=engine)

# Seed database on startup
seed_database()

app = FastAPI(
    title="3D&S Sports Center API",
    description="Backend API for 3D&S Sports Center Navotas - Court Reservation System",
    version="1.0.0",
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(sports.router)
app.include_router(reservations.router)
app.include_router(admin.router)
app.include_router(attendant.router)
app.include_router(public.router)


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "3D&S Sports Center API"}


@app.get("/")
def root():
    return {
        "message": "Welcome to 3D&S Sports Center API",
        "docs": "/docs",
        "version": "1.0.0",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

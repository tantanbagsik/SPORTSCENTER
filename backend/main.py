import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from database import engine, Base
from config import CORS_ORIGINS
from routes import auth, sports, reservations, admin, attendant, public
from seed import seed_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    seed_database()
    yield


app = FastAPI(
    title="3D&S Sports Center API",
    description="Backend API for 3D&S Sports Center Navotas - Court Reservation System",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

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

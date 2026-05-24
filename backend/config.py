import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./sports_center.db")

# Fix Neon/PostgreSQL URL for SQLAlchemy
if DATABASE_URL and DATABASE_URL.startswith("postgres") and "psycopg2" not in DATABASE_URL:
    DATABASE_URL = DATABASE_URL.replace("postgresql://", "postgresql+psycopg2://")

SECRET_KEY = os.getenv("SECRET_KEY", "3d&s-sports-center-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24

CORS_ORIGINS = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:3001,http://127.0.0.1:3000").split(",")

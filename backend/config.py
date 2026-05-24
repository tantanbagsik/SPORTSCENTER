import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./sports_center.db")
SECRET_KEY = os.getenv("SECRET_KEY", "3d&s-sports-center-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24  # 24 hours

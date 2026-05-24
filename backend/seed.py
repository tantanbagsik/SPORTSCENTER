import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from sqlalchemy.orm import Session
from database import engine, SessionLocal, Base
from models import User, Sport, Court, Announcement
from auth import get_password_hash


def seed_database():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    try:
        # Check if already seeded
        if db.query(User).count() > 0:
            print("Database already seeded.")
            return

        # Create admin user
        admin = User(
            email="admin@3dsports.com",
            username="admin",
            hashed_password=get_password_hash("admin123"),
            full_name="System Administrator",
            phone="+63 912 345 6789",
            role="admin",
            is_active=True,
        )
        db.add(admin)

        # Create attendant
        attendant = User(
            email="attendant@3dsports.com",
            username="attendant",
            hashed_password=get_password_hash("attendant123"),
            full_name="Juan Attendant",
            phone="+63 923 456 7890",
            role="attendant",
            is_active=True,
        )
        db.add(attendant)

        # Create sample customer
        customer = User(
            email="customer@example.com",
            username="customer",
            hashed_password=get_password_hash("customer123"),
            full_name="Maria Customer",
            phone="+63 934 567 8901",
            role="customer",
            is_active=True,
        )
        db.add(customer)
        db.flush()

        # Create sports
        sports_data = [
            {
                "name": "Basketball",
                "description": "Full-sized indoor basketball court with professional hardwood flooring, adjustable hoops, and electronic scoreboards.",
                "category": "Ball Sports",
                "price_per_hour": 300,
                "capacity": "10-20 players",
                "image_url": "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-basketball-ball",
            },
            {
                "name": "Volleyball",
                "description": "Indoor volleyball court with international standard dimensions and professional nets.",
                "category": "Ball Sports",
                "price_per_hour": 250,
                "capacity": "12-24 players",
                "image_url": "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-volleyball-ball",
            },
            {
                "name": "Badminton",
                "description": "Air-conditioned badminton courts with professional-grade matting and tournament-standard lighting.",
                "category": "Racket Sports",
                "price_per_hour": 200,
                "capacity": "2-4 players per court",
                "image_url": "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-table-tennis",
            },
            {
                "name": "Table Tennis",
                "description": "Professional table tennis area with international standard ITTF-approved tables.",
                "category": "Racket Sports",
                "price_per_hour": 150,
                "capacity": "2-4 players",
                "image_url": "https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-table-tennis",
            },
            {
                "name": "Futsal",
                "description": "Indoor futsal court with high-quality artificial turf and professional goals.",
                "category": "Ball Sports",
                "price_per_hour": 350,
                "capacity": "10-14 players",
                "image_url": "https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-futbol",
            },
            {
                "name": "Swimming",
                "description": "Olympic-sized swimming pool with 8 lanes, diving boards, and heated water.",
                "category": "Aquatics",
                "price_per_hour": 150,
                "capacity": "Up to 30 swimmers",
                "image_url": "https://images.unsplash.com/photo-1576610616656-d3aa5d1f4524?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-swimmer",
            },
            {
                "name": "Fitness Gym",
                "description": "Fully equipped fitness center with state-of-the-art cardio and strength training equipment.",
                "category": "Fitness",
                "price_per_hour": 100,
                "capacity": "Up to 50 people",
                "image_url": "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-dumbbell",
            },
            {
                "name": "Dance Studio",
                "description": "Spacious dance studio with mirrored walls, ballet barres, and premium sound system.",
                "category": "Fitness",
                "price_per_hour": 200,
                "capacity": "Up to 30 people",
                "image_url": "https://images.unsplash.com/photo-1547153760-18fc86324498?auto=format&fit=crop&w=600&q=80",
                "icon": "fa-music",
            },
        ]

        created_sports = []
        for s_data in sports_data:
            sport = Sport(**s_data)
            db.add(sport)
            db.flush()
            created_sports.append(sport)

            # Create courts for each sport
            court_names = {
                "Basketball": ["Main Court", "Training Court"],
                "Volleyball": ["Court A", "Court B"],
                "Badminton": ["Court 1", "Court 2", "Court 3", "Court 4"],
                "Table Tennis": ["Table 1", "Table 2", "Table 3"],
                "Futsal": ["Futsal Arena"],
                "Swimming": ["Main Pool", "Training Pool"],
                "Fitness Gym": ["Main Gym", "Cardio Zone", "Weight Room"],
                "Dance Studio": ["Studio A", "Studio B"],
            }

            for c_name in court_names.get(sport.name, ["Default Court"]):
                court = Court(sport_id=sport.id, name=c_name, is_available=True)
                db.add(court)

        # Create announcements
        announcements = [
            Announcement(
                title="Welcome to 3D&S Sports Center!",
                content="We are excited to announce the opening of our new badminton courts and swimming pool. Book your slots now!",
                is_published=True,
                created_by=admin.id,
            ),
            Announcement(
                title="Summer Promo - 20% Off",
                content="Enjoy 20% discount on all court bookings this summer. Use code: SUMMER20 when booking online.",
                is_published=True,
                created_by=admin.id,
            ),
            Announcement(
                title="Holiday Schedule",
                content="The sports center will be open during the holidays. Regular hours apply: 6:00 AM - 10:00 PM.",
                is_published=True,
                created_by=admin.id,
            ),
        ]
        for ann in announcements:
            db.add(ann)

        db.commit()
        print("Database seeded successfully!")
        print("\nDefault Login Credentials:")
        print("  Admin:     admin / admin123")
        print("  Attendant: attendant / attendant123")
        print("  Customer:  customer / customer123")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed_database()

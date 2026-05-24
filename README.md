# 🏟️ 3D&S Sports Center - Court Reservation System

A full-stack court reservation system for **3D&S Sports Center Navotas**. Built with React + Tailwind CSS (frontend) and Python FastAPI (backend).

## 🌐 Live Demo

- **Frontend:** `http://localhost:3000`
- **Backend API:** `http://localhost:8000`
- **API Docs (Swagger):** `http://localhost:8000/docs`

---

## ✨ Features

### 🏠 Frontend (React + Tailwind CSS)
- **Home Page** - Hero section, features, sports grid, testimonials, CTA
- **Sports Catalog** - 8 facilities with images, prices, descriptions, filters
- **Online Reservation** - 3-step booking: Sport > Info > Confirm
- **User Dashboard** - View/cancel your reservations
- **Admin Panel** - Dashboard stats, user management, reservations, announcements
- **Attendant Panel** - Today's reservations, check-in/check-out
- **Guest Management** - Walk-in registration with sport dropdown & price
- **Authentication** - Login/Register with role-based routing
- **Responsive Design** - Mobile-friendly with hamburger menu
- **Social Media Integration** - Facebook, Instagram, TikTok, Twitter

### 🖥️ Backend (Python FastAPI)
- **RESTful API** with auto-generated Swagger docs
- **JWT Authentication** - Role-based (admin, attendant, customer)
- **Sports CRUD** - Manage facilities, courts, pricing
- **Reservation System** - Create, confirm, cancel, check-in/out
- **Walk-in Guest Registration** - Time-in/time-out tracking
- **Admin Dashboard** - Stats, user management, announcements
- **Database** - SQLite (dev) / PostgreSQL (production via Neon)

---

## 📁 Project Structure

```
3d-sports-center/
├── backend/                    # Python FastAPI backend
│   ├── main.py                # FastAPI app entry point
│   ├── config.py              # Configuration & env vars
│   ├── database.py            # SQLAlchemy database setup
│   ├── models.py              # Database models
│   ├── schemas.py             # Pydantic schemas
│   ├── auth.py                # JWT authentication
│   ├── seed.py                # Database seeder
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment variables
│   ├── api/index.py           # Vercel serverless entry
│   ├── vercel.json            # Vercel deployment config
│   └── routes/
│       ├── auth.py            # Login/Register endpoints
│       ├── sports.py          # Sports & courts CRUD
│       ├── reservations.py    # Reservation management
│       ├── admin.py           # Admin dashboard & users
│       ├── attendant.py       # Check-in/check-out
│       └── public.py          # Public endpoints
├── src/                       # React frontend
│   ├── api/index.js           # API service layer
│   ├── context/AuthContext.js # Auth state management
│   ├── components/            # Reusable components
│   │   ├── Navbar.js          # Responsive navigation
│   │   ├── Hero.js            # Hero section
│   │   ├── Features.js        # Features grid
│   │   ├── SportsGrid.js      # Sports catalog
│   │   ├── Testimonials.js    # Testimonials
│   │   ├── CTABanner.js       # Call-to-action
│   │   └── Footer.js          # 4-column footer
│   └── pages/                 # Page components
│       ├── Home.js            # Landing page
│       ├── Sports.js          # Sports catalog page
│       ├── About.js           # About us
│       ├── Contact.js         # Contact form
│       ├── Reservation.js     # Booking system
│       ├── Login.js           # Login page
│       ├── Register.js        # Registration
│       ├── MyReservations.js  # User reservations
│       ├── AdminPage.js       # Admin dashboard
│       └── AttendantPage.js   # Attendant panel
├── public/
│   ├── index.html             # HTML template
│   └── manifest.json          # PWA manifest
├── .env                       # Frontend env vars
├── vercel.json                # Frontend Vercel config
├── tailwind.config.js         # Tailwind CSS config
├── postcss.config.js          # PostCSS config
└── package.json               # Node dependencies
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- **Node.js** v18+ and **npm**
- **Python** 3.10+
- **pip** (Python package manager)

### 1. Clone & Install Frontend
```bash
git clone https://github.com/tantanbagsik/SPORTSCENTER.git
cd SPORTSCENTER
npm install
```

### 2. Install Backend Dependencies
```bash
pip install -r backend/requirements.txt
```

### 3. Start Backend Server
```bash
cd backend
python main.py
```
The API will run at `http://localhost:8000`

### 4. Start Frontend Server
```bash
# In a new terminal, from project root
npm start
```
The app will open at `http://localhost:3000`

---

## 🔑 Default Login Credentials

| Role | Username | Password |
|------|----------|----------|
| **Admin** | `admin` | `admin123` |
| **Attendant** | `attendant` | `attendant123` |
| **Customer** | `customer` | `customer123` |

---

## 🐘 Database Setup (Production)

This project uses **Neon PostgreSQL** for production. The dev environment uses SQLite by default.

### Setup Neon PostgreSQL
1. Sign up at [neon.tech](https://neon.tech)
2. Create a project and copy your connection string
3. Add to `backend/.env`:
```env
DATABASE_URL=postgresql://user:pass@ep-xxxx.aws.neon.tech/neondb?sslmode=require
SECRET_KEY=your-secret-key-here
CORS_ORIGINS=http://localhost:3000,https://your-app.vercel.app
```

### Local Dev (SQLite)
No setup needed - SQLite is the default and creates `sports_center.db` automatically.

---

## ☁️ Deploy to Vercel

### Backend
```bash
cd backend
vercel --prod
```
Set environment variables in Vercel dashboard:
- `DATABASE_URL` - Your Neon PostgreSQL connection string
- `SECRET_KEY` - Random secure string
- `CORS_ORIGINS` - Frontend URL

### Frontend
```bash
# From project root
vercel --prod
```
Set environment variable:
- `REACT_APP_API_URL` - Backend URL (e.g., `https://your-backend.vercel.app/api`)

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/login` | User login | - |
| POST | `/api/auth/register` | User registration | - |
| GET | `/api/auth/me` | Current user | JWT |
| GET | `/api/sports` | List sports | JWT |
| POST | `/api/sports` | Create sport | Admin |
| GET | `/api/reservations` | List reservations | JWT |
| POST | `/api/reservations` | Create reservation | JWT |
| PUT | `/api/reservations/{id}/confirm` | Confirm reservation | Staff |
| POST | `/api/attendant/check-in` | Check-in guest | Staff |
| POST | `/api/attendant/check-out/{id}` | Check-out guest | Staff |
| GET | `/api/admin/dashboard` | Dashboard stats | Admin |
| GET | `/api/admin/users` | List users | Admin |

Full API docs at `http://localhost:8000/docs`

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Tailwind CSS 3** - Utility-first CSS
- **React Router 6** - Routing
- **Font Awesome** - Icons
- **Google Fonts** - Poppins & Montserrat

### Backend
- **Python FastAPI** - REST API framework
- **SQLAlchemy** - ORM
- **JWT** - Authentication
- **PostgreSQL** - Production database
- **SQLite** - Development database
- **bcrypt** - Password hashing

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is for **3D&S Sports Center Navotas**. All rights reserved.

---

## 📞 Contact

- **Facebook:** [3D&S Sports Center Navotas](https://www.facebook.com/profile.php?id=61557072639396)
- **GitHub:** [@tantanbagsik](https://github.com/tantanbagsik)
- **Location:** Navotas City, Metro Manila, Philippines

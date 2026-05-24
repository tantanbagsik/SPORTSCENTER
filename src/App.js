import React from "react";
import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Sports from "./pages/Sports";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Reservation from "./pages/Reservation";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyReservations from "./pages/MyReservations";
import AdminDashboard from "./pages/AdminPage";
import AttendantDashboard from "./pages/AttendantPage";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Admin routes - no navbar/footer */}
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* Attendant routes - no navbar/footer */}
        <Route path="/attendant" element={<AttendantDashboard />} />

        {/* Public routes with navbar/footer */}
        <Route
          path="/*"
          element={
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/sports" element={<Sports />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/reservation" element={<Reservation />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/my-reservations" element={<MyReservations />} />
                </Routes>
              </main>
              <Footer />
            </div>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;

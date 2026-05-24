import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getTodayReservations, checkIn, checkOut } from "../api";
import { useAuth } from "../context/AuthContext";

const AttendantDashboard = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
  }, [filter]);

  const loadReservations = async () => {
    setLoading(true);
    try {
      const data = await getTodayReservations(filter ? `?status=${filter}` : "");
      setReservations(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = async (id) => {
    try {
      await checkIn(id);
      loadReservations();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCheckOut = async (id) => {
    try {
      await checkOut(id);
      loadReservations();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    checked_in: "bg-blue-100 text-blue-700",
    completed: "bg-gray-100 text-gray-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
                <span className="font-heading font-bold text-lg">3D</span>
              </div>
              <div>
                <h1 className="font-heading font-bold text-lg">Attendant Panel</h1>
                <p className="text-xs text-white/70">{user?.full_name}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="text-white/70 hover:text-white text-sm flex items-center">
              <i className="fas fa-sign-out-alt mr-1"></i> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {["", "pending", "confirmed", "checked_in", "completed", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === s
                  ? "bg-primary text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-100 shadow"
              }`}
            >
              {s ? s.replace("_", " ") : "All"}
            </button>
          ))}
        </div>

        <div className="text-center mb-6">
          <p className="text-gray-500">
            <i className="fas fa-calendar-day mr-2"></i>
            {new Date().toLocaleDateString("en-PH", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20"><i className="fas fa-spinner fa-spin text-3xl text-primary"></i></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reservations.map((r) => (
              <div key={r.id} className="bg-white rounded-xl shadow hover:shadow-md transition-shadow p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-primary text-lg">{r.user_name}</h3>
                    <p className="text-gray-500 text-sm">{r.sport_name}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[r.status] || "bg-gray-100 text-gray-700"}`}>
                    {r.status?.replace("_", " ")}
                  </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <i className="fas fa-clock w-5 text-gray-400"></i>
                    <span>{r.start_time} - {r.end_time}</span>
                  </div>
                  {r.court_name && (
                    <div className="flex items-center">
                      <i className="fas fa-map-pin w-5 text-gray-400"></i>
                      <span>{r.court_name}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <i className="fas fa-hourglass-half w-5 text-gray-400"></i>
                    <span>{r.duration_hours} hour(s)</span>
                  </div>
                  <div className="flex items-center">
                    <i className="fas fa-tag w-5 text-gray-400"></i>
                    <span>₱{r.total_price}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  {(r.status === "confirmed" || r.status === "pending") && (
                    <button onClick={() => handleCheckIn(r.id)} className="btn-primary flex-1 text-sm py-2">
                      <i className="fas fa-sign-in-alt mr-1"></i> Check In
                    </button>
                  )}
                  {r.status === "checked_in" && (
                    <button onClick={() => handleCheckOut(r.id)} className="btn-secondary flex-1 text-sm py-2">
                      <i className="fas fa-sign-out-alt mr-1"></i> Check Out
                    </button>
                  )}
                  {(r.status === "completed" || r.status === "cancelled") && (
                    <div className="flex-1 text-center py-2 text-gray-400 text-sm">
                      <i className="fas fa-check-circle mr-1"></i>
                      {r.status === "completed" ? "Completed" : "Cancelled"}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {reservations.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-400">
                <i className="fas fa-calendar-times text-5xl mb-4"></i>
                <p>No reservations for today</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default AttendantDashboard;

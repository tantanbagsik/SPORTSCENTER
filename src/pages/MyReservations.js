import React, { useState, useEffect } from "react";
import { getMyReservations, cancelReservation } from "../api";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const MyReservations = () => {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    loadReservations();
  }, [filter]);

  const loadReservations = async () => {
    setLoading(true);
    try {
      const data = await getMyReservations(filter ? `?status=${filter}` : "");
      setReservations(data.reservations || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm("Cancel this reservation?")) {
      try {
        await cancelReservation(id);
        loadReservations();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    confirmed: "bg-green-100 text-green-700",
    checked_in: "bg-blue-100 text-blue-700",
    completed: "bg-gray-100 text-gray-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-primary">My Reservations</h1>
            <p className="text-gray-500">Welcome back, {user?.full_name}</p>
          </div>
          <Link to="/reservation" className="btn-primary">
            <i className="fas fa-plus mr-2"></i>New Booking
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {["", "pending", "confirmed", "checked_in", "completed", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === s ? "bg-primary text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-100 shadow"
              }`}
            >
              {s ? s.replace("_", " ") : "All"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20"><i className="fas fa-spinner fa-spin text-3xl text-primary"></i></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reservations.map((r) => (
              <div key={r.id} className="bg-white rounded-xl shadow p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-bold text-primary text-lg">{r.sport?.name || "Sport"}</h3>
                    <p className="text-gray-500 text-sm">{r.court?.name || "No court assigned"}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[r.status] || ""}`}>
                    {r.status?.replace("_", " ")}
                  </span>
                </div>
                <div className="space-y-1 text-sm text-gray-600 mb-4">
                  <p><i className="fas fa-calendar w-5 text-gray-400"></i> {r.reservation_date?.slice(0, 10)}</p>
                  <p><i className="fas fa-clock w-5 text-gray-400"></i> {r.start_time} - {r.end_time}</p>
                  <p><i className="fas fa-hourglass-half w-5 text-gray-400"></i> {r.duration_hours} hour(s)</p>
                  <p><i className="fas fa-tag w-5 text-gray-400"></i> ₱{r.total_price}</p>
                </div>
                {r.status === "pending" && (
                  <button onClick={() => handleCancel(r.id)} className="text-red-500 hover:text-red-700 text-sm">
                    <i className="fas fa-times mr-1"></i> Cancel
                  </button>
                )}
              </div>
            ))}
            {reservations.length === 0 && (
              <div className="col-span-full text-center py-20 text-gray-400">
                <i className="fas fa-calendar-times text-5xl mb-4"></i>
                <p>No reservations yet</p>
                <Link to="/reservation" className="btn-primary inline-block mt-4">Book Now</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyReservations;

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getDashboardStats,
  getReservations,
  getUsers,
  getAnnouncements,
  createAnnouncement,
  deleteAnnouncement,
} from "../api";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [annForm, setAnnForm] = useState({ title: "", content: "" });

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (activeTab === "dashboard") {
        const data = await getDashboardStats();
        setStats(data);
      } else if (activeTab === "reservations") {
        const data = await getReservations("?limit=50");
        setReservations(data.reservations || []);
      } else if (activeTab === "users") {
        const data = await getUsers("?limit=50");
        setUsers(data.users || []);
      } else if (activeTab === "announcements") {
        const data = await getAnnouncements();
        setAnnouncements(data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await createAnnouncement(annForm);
      setAnnForm({ title: "", content: "" });
      loadData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteAnnouncement = async (id) => {
    if (window.confirm("Delete this announcement?")) {
      await deleteAnnouncement(id);
      loadData();
    }
  };

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: "fa-chart-pie" },
    { id: "reservations", label: "Reservations", icon: "fa-calendar-check" },
    { id: "users", label: "Users", icon: "fa-users" },
    { id: "announcements", label: "Announcements", icon: "fa-bullhorn" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white flex-shrink-0 hidden md:block">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center">
              <span className="font-heading font-bold text-lg">3D</span>
            </div>
            <div>
              <p className="font-heading font-bold">3D&S Admin</p>
              <p className="text-xs text-white/60">{user?.full_name}</p>
            </div>
          </div>
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors text-sm ${
                  activeTab === tab.id
                    ? "bg-white/20 text-white"
                    : "text-white/70 hover:bg-white/10"
                }`}
              >
                <i className={`fas ${tab.icon} w-5 text-center`}></i>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="absolute bottom-0 left-0 w-64 p-6">
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors text-sm"
          >
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Mobile Header */}
        <div className="md:hidden bg-primary text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
              <span className="font-heading font-bold text-sm">3D</span>
            </div>
            <span className="font-heading font-bold">Admin Panel</span>
          </div>
          <div className="flex space-x-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1 rounded text-xs ${
                  activeTab === tab.id ? "bg-white/20" : "text-white/60"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div>
              <h1 className="text-2xl font-heading font-bold text-primary mb-6">Dashboard</h1>
              {loading ? (
                <div className="text-center py-20"><i className="fas fa-spinner fa-spin text-3xl text-primary"></i></div>
              ) : stats ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                      { label: "Total Users", value: stats.total_users, color: "bg-blue-500", icon: "fa-users" },
                      { label: "Reservations", value: stats.total_reservations, color: "bg-green-500", icon: "fa-calendar" },
                      { label: "Revenue", value: `₱${stats.total_revenue.toLocaleString()}`, color: "bg-purple-500", icon: "fa-peso-sign" },
                      { label: "Active Courts", value: stats.active_courts, color: "bg-orange-500", icon: "fa-running" },
                    ].map((s) => (
                      <div key={s.label} className="bg-white rounded-xl shadow p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-gray-500 text-sm">{s.label}</p>
                            <p className="text-2xl font-heading font-bold text-primary mt-1">{s.value}</p>
                          </div>
                          <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center`}>
                            <i className={`fas ${s.icon} text-white text-xl`}></i>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl shadow p-6">
                      <h3 className="font-bold text-primary mb-4">Today's Overview</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-gray-600">Today's Reservations</span>
                          <span className="font-bold text-primary">{stats.today_reservations}</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b">
                          <span className="text-gray-600">Pending Check-ins</span>
                          <span className="font-bold text-orange-500">{stats.pending_checkins}</span>
                        </div>
                        <div className="flex justify-between items-center py-2">
                          <span className="text-gray-600">Popular Sports</span>
                          <span className="font-bold text-primary">
                            {stats.popular_sports?.slice(0, 3).map((s) => s.name).join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white rounded-xl shadow p-6">
                      <h3 className="font-bold text-primary mb-4">Recent Reservations</h3>
                      <div className="space-y-2">
                        {stats.recent_reservations?.slice(0, 5).map((r) => (
                          <div key={r.id} className="flex justify-between items-center py-2 border-b text-sm">
                            <div>
                              <p className="font-medium">{r.user?.full_name || "Unknown"}</p>
                              <p className="text-gray-500 text-xs">{r.sport?.name} - {r.reservation_date?.slice(0, 10)}</p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              r.status === "confirmed" ? "bg-green-100 text-green-700" :
                              r.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                              "bg-gray-100 text-gray-700"
                            }`}>{r.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          )}

          {/* Reservations Tab */}
          {activeTab === "reservations" && (
            <div>
              <h1 className="text-2xl font-heading font-bold text-primary mb-6">All Reservations</h1>
              {loading ? (
                <div className="text-center py-20"><i className="fas fa-spinner fa-spin text-3xl text-primary"></i></div>
              ) : (
                <div className="bg-white rounded-xl shadow overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">ID</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Customer</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Sport</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Date</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Time</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Amount</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {reservations.map((r) => (
                          <tr key={r.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">#{r.id}</td>
                            <td className="px-4 py-3">{r.user?.full_name || "N/A"}</td>
                            <td className="px-4 py-3">{r.sport?.name || "N/A"}</td>
                            <td className="px-4 py-3">{r.reservation_date?.slice(0, 10)}</td>
                            <td className="px-4 py-3">{r.start_time}</td>
                            <td className="px-4 py-3">₱{r.total_price}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                r.status === "confirmed" ? "bg-green-100 text-green-700" :
                                r.status === "pending" ? "bg-yellow-100 text-yellow-700" :
                                r.status === "checked_in" ? "bg-blue-100 text-blue-700" :
                                r.status === "completed" ? "bg-gray-100 text-gray-700" :
                                "bg-red-100 text-red-700"
                              }`}>{r.status}</span>
                            </td>
                          </tr>
                        ))}
                        {reservations.length === 0 && (
                          <tr><td colSpan="7" className="px-4 py-8 text-center text-gray-400">No reservations found</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div>
              <h1 className="text-2xl font-heading font-bold text-primary mb-6">User Management</h1>
              {loading ? (
                <div className="text-center py-20"><i className="fas fa-spinner fa-spin text-3xl text-primary"></i></div>
              ) : (
                <div className="bg-white rounded-xl shadow overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">ID</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Name</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Username</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Email</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Role</th>
                          <th className="px-4 py-3 text-left font-semibold text-gray-600">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {users.map((u) => (
                          <tr key={u.id} className="hover:bg-gray-50">
                            <td className="px-4 py-3">#{u.id}</td>
                            <td className="px-4 py-3 font-medium">{u.full_name}</td>
                            <td className="px-4 py-3">{u.username}</td>
                            <td className="px-4 py-3">{u.email}</td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                u.role === "admin" ? "bg-purple-100 text-purple-700" :
                                u.role === "attendant" ? "bg-blue-100 text-blue-700" :
                                "bg-gray-100 text-gray-700"
                              }`}>{u.role}</span>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                u.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                              }`}>{u.is_active ? "Active" : "Inactive"}</span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Announcements Tab */}
          {activeTab === "announcements" && (
            <div>
              <h1 className="text-2xl font-heading font-bold text-primary mb-6">Announcements</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-bold text-primary mb-4">Create Announcement</h3>
                  <form onSubmit={handleCreateAnnouncement} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                      <input type="text" value={annForm.title} onChange={(e) => setAnnForm({ ...annForm, title: e.target.value })} className="input-field" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                      <textarea value={annForm.content} onChange={(e) => setAnnForm({ ...annForm, content: e.target.value })} rows={4} className="input-field" required />
                    </div>
                    <button type="submit" className="btn-primary"><i className="fas fa-plus mr-2"></i>Publish</button>
                  </form>
                </div>
                <div className="bg-white rounded-xl shadow p-6">
                  <h3 className="font-bold text-primary mb-4">Recent Announcements</h3>
                  {loading ? (
                    <div className="text-center py-8"><i className="fas fa-spinner fa-spin text-primary"></i></div>
                  ) : (
                    <div className="space-y-3">
                      {announcements.map((a) => (
                        <div key={a.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start">
                            <h4 className="font-semibold text-primary">{a.title}</h4>
                            <button onClick={() => handleDeleteAnnouncement(a.id)} className="text-red-500 hover:text-red-700">
                              <i className="fas fa-trash"></i>
                            </button>
                          </div>
                          <p className="text-gray-600 text-sm mt-1">{a.content}</p>
                          <p className="text-gray-400 text-xs mt-2">{a.created_at?.slice(0, 10)}</p>
                        </div>
                      ))}
                      {announcements.length === 0 && (
                        <p className="text-gray-400 text-center py-8">No announcements yet</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

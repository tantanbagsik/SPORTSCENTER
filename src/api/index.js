const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

let authToken = localStorage.getItem("token");

export const setAuthToken = (token) => {
  authToken = token;
  localStorage.setItem("token", token);
};

export const clearAuthToken = () => {
  authToken = null;
  localStorage.removeItem("token");
};

export const getToken = () => authToken;

const request = async (endpoint, options = {}) => {
  const config = {
    headers: {
      "Content-Type": "application/json",
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...options.headers,
    },
    ...options,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  if (response.status === 401) {
    clearAuthToken();
    window.location.href = "/login";
    throw new Error("Unauthorized");
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.detail || "Request failed");
  }
  return data;
};

// Auth
export const login = (username, password) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const register = (userData) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });

export const getMe = () => request("/auth/me");

export const updateMe = (data) =>
  request("/auth/me", {
    method: "PUT",
    body: JSON.stringify(data),
  });

// Sports
export const getSports = (params = "") =>
  request(`/sports${params}`);

export const getSport = (id) => request(`/sports/${id}`);

export const createSport = (data) =>
  request("/sports", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateSport = (id, data) =>
  request(`/sports/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const deleteSport = (id) =>
  request(`/sports/${id}`, { method: "DELETE" });

// Reservations
export const getReservations = (params = "") =>
  request(`/reservations${params}`);

export const getMyReservations = (params = "") =>
  request(`/reservations/my${params}`);

export const getReservation = (id) => request(`/reservations/${id}`);

export const createReservation = (data) =>
  request("/reservations", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const updateReservation = (id, data) =>
  request(`/reservations/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const cancelReservation = (id) =>
  request(`/reservations/${id}`, { method: "DELETE" });

export const confirmReservation = (id) =>
  request(`/reservations/${id}/confirm`, { method: "PUT" });

// Admin
export const getDashboardStats = () => request("/admin/dashboard");

export const getUsers = (params = "") => request(`/admin/users${params}`);

export const updateUser = (id, data) =>
  request(`/admin/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });

export const changeUserRole = (id, role) =>
  request(`/admin/users/${id}/role?new_role=${role}`, { method: "PUT" });

export const deactivateUser = (id) =>
  request(`/admin/users/${id}`, { method: "DELETE" });

export const getAnnouncements = () => request("/admin/announcements");

export const createAnnouncement = (data) =>
  request("/admin/announcements", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const deleteAnnouncement = (id) =>
  request(`/admin/announcements/${id}`, { method: "DELETE" });

// Attendant
export const getTodayReservations = (status = "") =>
  request(`/attendant/today-reservations${status ? `?status=${status}` : ""}`);

export const checkIn = (reservationId, notes = "") =>
  request("/attendant/check-in", {
    method: "POST",
    body: JSON.stringify({ reservation_id: reservationId, notes }),
  });

export const checkOut = (reservationId) =>
  request(`/attendant/check-out/${reservationId}`, { method: "POST" });

// Public
export const getAvailableSlots = (sportId, date) =>
  request(`/public/available-slots?sport_id=${sportId}&date_str=${date}`);

export const getPublicAnnouncements = () => request("/public/announcements");

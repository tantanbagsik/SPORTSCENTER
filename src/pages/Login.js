import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login as apiLogin } from "../api";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await apiLogin(form.username, form.password);
      const token = result.access_token;

      const userRes = await fetch(
        `${process.env.REACT_APP_API_URL || "http://localhost:8000/api"}/auth/me`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const userData = await userRes.json();

      if (!userRes.ok) throw new Error(userData.detail || "Failed to get user");

      loginUser(token, userData);

      if (rememberMe) localStorage.setItem("remembered_user", form.username);

      if (userData.role === "admin") navigate("/admin");
      else if (userData.role === "attendant") navigate("/attendant");
      else navigate("/my-reservations");
    } catch (err) {
      setError(err.message || "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex relative overflow-hidden">
      {/* Left - Branding & Background */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-primary via-primary-light to-primary-dark items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full"></div>
        </div>

        <div className="relative z-10 text-center px-12">
          <div className="w-24 h-24 bg-secondary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-secondary/30 animate-bounce-slow">
            <span className="text-white font-heading font-bold text-4xl">3D</span>
          </div>
          <h1 className="text-4xl font-heading font-bold text-white mb-4">
            3D&S Sports Center
          </h1>
          <p className="text-white/70 text-lg max-w-md mx-auto leading-relaxed">
            Your premier sports destination in Navotas. Book courts, track games,
            and manage your sports experience.
          </p>

          <div className="grid grid-cols-3 gap-6 mt-12">
            {[
              { icon: "fa-basketball-ball", label: "Basketball" },
              { icon: "fa-volleyball-ball", label: "Volleyball" },
              { icon: "fa-table-tennis", label: "Badminton" },
              { icon: "fa-swimmer", label: "Swimming" },
              { icon: "fa-dumbbell", label: "Fitness" },
              { icon: "fa-futbol", label: "Futsal" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-2 hover:bg-white/20 transition-colors">
                  <i className={`fas ${s.icon} text-white text-lg`}></i>
                </div>
                <span className="text-white/60 text-xs">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-6">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-heading font-bold text-2xl">3D</span>
            </div>
            <h2 className="text-2xl font-heading font-bold text-primary">Welcome Back</h2>
            <p className="text-gray-500 mt-1">Sign in to continue</p>
          </div>

          {/* Desktop Title */}
          <div className="hidden lg:block mb-8">
            <h2 className="text-3xl font-heading font-bold text-primary">Welcome Back</h2>
            <p className="text-gray-500 mt-2">
              Sign in to your account to continue
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-4 rounded-xl mb-6 text-sm flex items-start animate-slide-up">
              <i className="fas fa-exclamation-circle mt-0.5 mr-3 text-red-400"></i>
              <span>{error}</span>
            </div>
          )}

          {/* Login Form */}
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-8 border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Username or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <i className="fas fa-user text-sm"></i>
                  </div>
                  <input
                    type="text"
                    value={form.username}
                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                    className="input-field pl-10"
                    placeholder="Enter your username"
                    required
                    autoFocus
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-400">
                    <i className="fas fa-lock text-sm"></i>
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="input-field pl-10 pr-10"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <i className={`fas ${showPassword ? "fa-eye-slash" : "fa-eye"} text-sm`}></i>
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="ml-2 text-sm text-gray-600 group-hover:text-gray-800 transition-colors">
                    Remember me
                  </span>
                </label>
                <a
                  href="/"
                  className="text-sm text-secondary hover:text-red-700 font-medium transition-colors"
                  onClick={(e) => e.preventDefault()}
                >
                  Forgot password?
                </a>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center py-3.5 text-base relative overflow-hidden group"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Signing in...
                  </>
                ) : (
                  <>
                    <span className="relative z-10 flex items-center">
                      <i className="fas fa-sign-in-alt mr-2"></i>
                      Sign In
                    </span>
                    <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-400">or</span>
              </div>
            </div>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-secondary font-semibold hover:text-red-700 transition-colors"
              >
                Create one here
              </Link>
            </p>
          </div>

          {/* Demo Accounts */}
          <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-xl border border-gray-100 p-4">
            <p className="text-xs text-gray-400 text-center mb-3 flex items-center justify-center">
              <i className="fas fa-info-circle mr-1.5"></i>
              Demo Accounts (use these to test)
            </p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { role: "Admin", user: "admin", icon: "fa-crown", color: "text-purple-600" },
                { role: "Staff", user: "attendant", icon: "fa-user-tie", color: "text-blue-600" },
                { role: "Customer", user: "customer", icon: "fa-user", color: "text-green-600" },
              ].map((d) => (
                <button
                  key={d.role}
                  type="button"
                  onClick={() => {
                    setForm({ username: d.user, password: `${d.user}123` });
                  }}
                  className="bg-gray-50 hover:bg-gray-100 rounded-lg p-2.5 text-center transition-colors group border border-transparent hover:border-gray-200"
                >
                  <i className={`fas ${d.icon} ${d.color} text-sm mb-1`}></i>
                  <p className={`font-semibold text-xs ${d.color}`}>{d.role}</p>
                  <p className="text-gray-400 text-[10px] mt-0.5 font-mono">{d.user} / {d.user}123</p>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-400 mt-6">
            &copy; {new Date().getFullYear()} 3D&S Sports Center Navotas
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

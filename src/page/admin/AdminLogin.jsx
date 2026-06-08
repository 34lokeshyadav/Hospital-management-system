import { useState, useContext, useEffect } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { FaEnvelope, FaLock, FaShieldAlt } from "react-icons/fa";
import { checkAdminExists } from "../../services/adminService";

export default function AdminLogin() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location?.state?.email) setEmail(location.state.email);
    if (location?.state?.success) setSuccess(location.state.success);
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      setLoading(false);
      return;
    }

    try {
      // First check if admin account exists
      const exists = await checkAdminExists(email.trim());
      if (!exists) {
        setError("Admin account not found. Please register first.");
        // Redirect to admin registration with prefilled email
        navigate("/admin/register", { state: { email: email.trim() } });
        return;
      }

      const user = await login({ email: email.trim(), password: password.trim(), role: "ADMIN" });
      if (user.role !== "ADMIN") {
        setError("Access denied. Please use admin credentials.");
        return;
      }
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err?.message || err?.detail || "Admin login failed. Please try again.");
      console.error("Admin login error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-10 shadow-2xl ring-1 ring-white/10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-cyan-400">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-cyan-300">
                <FaShieldAlt className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Hospital Portal</p>
                <h1 className="text-3xl font-semibold text-white">Admin Access</h1>
              </div>
            </div>
            <p className="text-slate-300 leading-7">
              Secure administrator access for hospital management. Review doctors, patients, and appointments from a rich dashboard designed for admin workflows.
            </p>
            <div className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Admin login</p>
              <p className="mt-3 text-2xl font-semibold text-white">Sign in securely</p>
              <p className="mt-2 text-slate-400">Use your administrator credentials to manage system data and review requests.</p>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-slate-900/10 text-slate-900">
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Admin Login</p>
              <h2 className="mt-3 text-3xl font-semibold">Sign in to continue</h2>
            </div>

            {success && (
              <div className="rounded-3xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 mb-4">
                {success}
              </div>
            )}

            {error && (
              <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 mb-5">
                {error}
              </div>
            )}

            <form className="space-y-5" onSubmit={handleSubmit}>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <FaEnvelope /> Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  placeholder="admin@hospital.com"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                  <FaLock /> Password
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  placeholder="Enter your password"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-3xl bg-cyan-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-500 transition"
              >
                {loading ? "Signing in..." : "Admin Login"}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-500">
              Need doctor or patient access?{' '}
              <Link to="/login" className="font-semibold text-cyan-600 hover:text-cyan-500">
                Go to standard login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

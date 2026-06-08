import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser, FaPhone } from "react-icons/fa";
import { registerAdmin, checkAdminExists } from "../../services/adminService";

export default function AdminRegister() {
  const navigate = useNavigate();
  const location = useLocation();
  const prefillEmail = location?.state?.email || "";

  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState(prefillEmail);
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (prefillEmail) setEmail(prefillEmail);
  }, [prefillEmail]);

  const validate = () => {
    if (!adminName.trim()) return "Please enter admin name.";
    if (!email.trim()) return "Please enter email.";
    const re = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\\.,;:\s@\"]+\.)+[^<>()[\]\\.,;:\s@\"]{2,})$/i;
    if (!re.test(email.trim())) return "Please enter a valid email address.";
    if (!password || password.length < 6) return "Password must be at least 6 characters.";
    if (!phoneNumber.trim()) return "Please enter phone number.";
    if (!secretKey.trim()) return "Please enter Admin Secret Key.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    setLoading(true);

    try {
      // Prevent duplicate registration
      const exists = await checkAdminExists(email.trim());
      if (exists) {
        setError("An admin with this email already exists.");
        setLoading(false);
        return;
      }

      await registerAdmin({ adminName: adminName.trim(), email: email.trim(), password, phoneNumber: phoneNumber.trim(), secretKey: secretKey.trim() });
      // Redirect back to login with success message and prefilled email
      navigate("/admin/login", { state: { email: email.trim(), success: "Admin account created successfully. Please login." } });
    } catch (err) {
      const msg = err?.message || err?.detail || err?.error || (err && typeof err === "string" ? err : "Registration failed. Please try again.");
      setError(msg);
      console.error("Admin register error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
        <h2 className="text-2xl font-semibold text-slate-900">Admin Registration</h2>
        <p className="text-sm text-slate-500 mt-1">Only authorized users can create admin accounts.</p>

        {error && (
          <div className="rounded-md bg-red-50 border border-red-200 text-red-700 px-4 py-3 my-4">{error}</div>
        )}

        <form className="space-y-4 mt-6" onSubmit={handleSubmit}>
          <label className="block">
            <span className="text-sm text-slate-700 flex items-center gap-2"><FaUser /> Admin Name</span>
            <input value={adminName} onChange={(e) => setAdminName(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3" placeholder="Dr. Admin Name" />
          </label>

          <label className="block">
            <span className="text-sm text-slate-700 flex items-center gap-2"><FaEnvelope /> Email</span>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3" placeholder="admin@hospital.com" />
          </label>

          <label className="block">
            <span className="text-sm text-slate-700 flex items-center gap-2"><FaLock /> Password</span>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3" placeholder="Choose a secure password" />
          </label>

          <label className="block">
            <span className="text-sm text-slate-700 flex items-center gap-2"><FaPhone /> Phone Number</span>
            <input value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3" placeholder="+1 555 555 5555" />
          </label>

          <label className="block">
            <span className="text-sm text-slate-700">Admin Secret Key</span>
            <input value={secretKey} onChange={(e) => setSecretKey(e.target.value)} className="mt-2 w-full rounded-xl border px-4 py-3" placeholder="Enter the admin secret key" />
          </label>

          <div className="flex items-center gap-4">
            <button type="submit" className="rounded-xl bg-cyan-600 text-white px-6 py-2 font-semibold">{loading ? "Creating..." : "Create Admin"}</button>
            <Link to="/admin/login" className="text-sm text-slate-600 hover:underline">Back to Admin Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

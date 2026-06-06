import { useState } from "react";
import { FaBriefcaseMedical, FaEnvelope, FaLock, FaCalendarAlt, FaBuilding, FaIdBadge, FaUserMd } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { addDoctor } from "../../services/doctorService";

export default function DoctorRegister() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    doctorId: "",
    doctorName: "",
    specialization: "",
    availableDays: "",
    department_department_id: "",
    email: location.state?.email || "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { doctorId, doctorName, specialization, availableDays, department_department_id, email, password } = form;
    if (!doctorId || !doctorName || !specialization || !availableDays || !department_department_id || !email || !password) {
      setError("Please complete all required registration fields.");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        doctorId: doctorId.trim(),
        doctor_id: doctorId.trim(),
        doctorName: doctorName.trim(),
        doctor_name: doctorName.trim(),
        specialization: specialization.trim(),
        availableDays: availableDays.trim(),
        available_days: availableDays.trim(),
        department_department_id: department_department_id.trim(),
        email: email.trim(),
        password: password.trim(),
      };

      await addDoctor(payload);
      setSuccess("Doctor registered successfully. You can now sign in with your credentials.");
      setError("");
      setForm((prev) => ({ ...prev, password: "" }));
    } catch (apiError) {
      const errorMessage =
        apiError?.message ||
        apiError?.detail ||
        apiError?.error ||
        (typeof apiError === "string" ? apiError : "Unable to register doctor. Please try again.");
      setError(errorMessage);
      console.error("Doctor registration failed:", apiError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-10 shadow-2xl ring-1 ring-white/10">
          <div className="mb-8 flex items-center gap-3 text-cyan-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
              <FaUserMd className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Doctor Registration</p>
              <h1 className="text-3xl font-semibold text-white mt-2">Join the hospital network</h1>
            </div>
          </div>

          <p className="max-w-lg text-slate-300 leading-7">
            Register a new doctor profile for secure access to the dashboard, appointments, and medical records.
            Enter your professional details and login credentials to complete registration.
          </p>

          <div className="mt-10 grid gap-4">
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Quick note</p>
              <p className="mt-3 text-2xl font-semibold text-white">Your account will be ready to use immediately.</p>
              <p className="mt-2 text-slate-400">Doctor registration creates the profile record and keeps login flow consistent with the existing system.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-900/70 p-5 ring-1 ring-white/10">
                <p className="text-sm text-slate-400">Required fields</p>
                <p className="mt-3 text-3xl font-semibold text-white">Doctor details</p>
              </div>
              <div className="rounded-3xl bg-slate-900/70 p-5 ring-1 ring-white/10">
                <p className="text-sm text-slate-400">Next step</p>
                <p className="mt-3 text-3xl font-semibold text-white">Login ready</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-slate-900/10">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900 text-white shadow">
              <FaBriefcaseMedical className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Doctor Registration</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">Create your account</h2>
            </div>
          </div>

          {error && (
            <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 mb-4">
              {success}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaIdBadge className="h-4 w-4 text-cyan-500" /> Doctor ID
              </span>
              <input
                value={form.doctorId}
                onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                type="text"
                placeholder="D-1001"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaUserMd className="h-4 w-4 text-cyan-500" /> Doctor name
              </span>
              <input
                value={form.doctorName}
                onChange={(e) => setForm({ ...form, doctorName: e.target.value })}
                type="text"
                placeholder="Dr. Jane Doe"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaHospital className="h-4 w-4 text-cyan-500" /> Specialization
              </span>
              <input
                value={form.specialization}
                onChange={(e) => setForm({ ...form, specialization: e.target.value })}
                type="text"
                placeholder="Cardiology"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaCalendarAlt className="h-4 w-4 text-cyan-500" /> Available days
              </span>
              <input
                value={form.availableDays}
                onChange={(e) => setForm({ ...form, availableDays: e.target.value })}
                type="text"
                placeholder="Mon, Wed, Fri"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaBuilding className="h-4 w-4 text-cyan-500" /> Department ID
              </span>
              <input
                value={form.department_department_id}
                onChange={(e) => setForm({ ...form, department_department_id: e.target.value })}
                type="text"
                placeholder="DEP-01"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaEnvelope className="h-4 w-4 text-cyan-500" /> Email address
              </span>
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                type="email"
                placeholder="doctor@example.com"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                <FaLock className="h-4 w-4 text-cyan-500" /> Password
              </span>
              <input
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                type="password"
                placeholder="Create a password"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                required
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? "Registering doctor..." : "Register Doctor"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-500">
            Already have a doctor account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="font-semibold text-cyan-600 hover:text-cyan-700"
            >
              Go back to login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

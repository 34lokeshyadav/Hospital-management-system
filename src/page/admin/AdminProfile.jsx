import { useContext, useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import { AuthContext } from "../../context/AuthContext";

export default function AdminProfile() {
  const { user, updateProfile } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || user.adminName || user.fullName || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim()) {
      setError("Name cannot be empty.");
      return;
    }

    updateProfile({ name: name.trim(), email: email.trim() });
    setMessage("Profile updated successfully.");
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!newPassword || !confirmPassword) {
      setError("Please complete both password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    updateProfile({ password: newPassword });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setMessage("Password updated successfully.");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="rounded-3xl bg-white p-6 shadow">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Admin Profile</h1>
              <p className="mt-2 text-slate-500">Manage your profile information and change password securely.</p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-3xl bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-slate-900">Profile Details</h2>
            <p className="mt-2 text-slate-500">Update your name and contact information.</p>
            <form onSubmit={handleSave} className="mt-6 space-y-4">
              {message && <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700">{message}</div>}
              {error && <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-700">{error}</div>}
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  disabled
                />
              </label>
              <button
                type="submit"
                className="rounded-3xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-500"
              >
                Save Profile
              </button>
            </form>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-slate-900">Change Password</h2>
            <p className="mt-2 text-slate-500">Update your administrator password.</p>
            <form onSubmit={handlePasswordChange} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Current Password</span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">New Password</span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Confirm New Password</span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                />
              </label>
              <button
                type="submit"
                className="rounded-3xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-500"
              >
                Update Password
              </button>
            </form>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

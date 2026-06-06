import { useState, useEffect, useContext } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [role, setRole] = useState("DOCTOR");
  const [success, setSuccess] = useState("");

  const getUserDisplayName = (user) => {
    return (
      user?.name ||
      user?.patientName ||
      user?.patient_name ||
      user?.fullName ||
      user?.firstName ||
      user?.first_name ||
      user?.username ||
      ""
    );
  };

  useEffect(() => {
    if (user) {
      setName(getUserDisplayName(user));
      setRole(user.role || "DOCTOR");
    }
  }, [user]);

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, role });
    setSuccess("Profile updated successfully.");
    window.setTimeout(() => setSuccess(""), 3000);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center">
        <p className="text-lg">No user data found. Please log in again.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar role={user?.role || "DOCTOR"} />
        <div className="flex-1">
          <Navbar user={user} />
          <main className="p-6">
            <div className="bg-white rounded-2xl p-6 shadow mb-6">
              <h2 className="text-2xl font-semibold">Profile</h2>
              <p className="mt-2 text-slate-500">Update your display name and role from here.</p>
            </div>

            <form onSubmit={handleSave} className="grid gap-6 rounded-3xl bg-white p-6 shadow">
              {success && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700">
                  {success}
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                  >
                    <option value="DOCTOR">Doctor</option>
                    <option value="PATIENT">Patient</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-1 text-lg font-medium text-slate-900">{user.email || "-"}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Current Role</p>
                  <p className="mt-1 text-lg font-medium text-slate-900">{user.role || "DOCTOR"}</p>
                </div>
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-400"
              >
                Save Profile
              </button>
            </form>
          </main>
        </div>
      </div>
    </div>
  );
}

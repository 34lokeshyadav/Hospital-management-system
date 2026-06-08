import { useEffect, useMemo, useState } from "react";
import { FaPlus, FaSearch, FaTrash, FaUserMd, FaToggleOn, FaToggleOff } from "react-icons/fa";
import AdminLayout from "./AdminLayout";
import Card from "../../components/Cards/Card";
import { getDoctors, addDoctor, updateDoctor, deleteDoctor } from "../../services/doctorService";

const normalizeId = (doctor) => doctor?.id || doctor?._id || doctor?.doctorId || doctor?.doctor_id;
const normalizeName = (doctor) => doctor?.doctorName || doctor?.doctor_name || doctor?.name || "Unknown";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [formState, setFormState] = useState({
    doctorName: "",
    email: "",
    specialization: "",
    phoneNumber: "",
    status: "ACTIVE",
  });
  const [formMode, setFormMode] = useState("ADD");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Unable to load doctors", err);
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    if (selectedDoctor) {
      setFormState({
        doctorName: normalizeName(selectedDoctor),
        email: selectedDoctor.email || selectedDoctor.doctorEmail || "",
        specialization: selectedDoctor.specialization || selectedDoctor.speciality || selectedDoctor.department || "",
        phoneNumber: selectedDoctor.phoneNumber || selectedDoctor.phone_number || "",
        status: selectedDoctor.status || "ACTIVE",
      });
      setFormMode("EDIT");
    }
  }, [selectedDoctor]);

  const filteredDoctors = useMemo(() => {
    const term = search.trim().toLowerCase();
    return doctors.filter((doctor) => {
      const name = normalizeName(doctor).toLowerCase();
      const email = String(doctor.email || doctor.doctorEmail || "").toLowerCase();
      const spec = String(doctor.specialization || doctor.speciality || doctor.department || "").toLowerCase();
      return name.includes(term) || email.includes(term) || spec.includes(term);
    });
  }, [doctors, search]);

  const resetForm = () => {
    setSelectedDoctor(null);
    setFormMode("ADD");
    setFormState({ doctorName: "", email: "", specialization: "", phoneNumber: "", status: "ACTIVE" });
    setError("");
    setMessage("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (!formState.doctorName.trim() || !formState.email.trim()) {
      setError("Name and email are required.");
      setLoading(false);
      return;
    }

    try {
      if (formMode === "ADD") {
        await addDoctor({
          doctorName: formState.doctorName.trim(),
          email: formState.email.trim(),
          specialization: formState.specialization.trim(),
          phoneNumber: formState.phoneNumber.trim(),
          status: formState.status,
        });
        setMessage("Doctor created successfully.");
      } else {
        const id = normalizeId(selectedDoctor);
        await updateDoctor(id, {
          doctorName: formState.doctorName.trim(),
          email: formState.email.trim(),
          specialization: formState.specialization.trim(),
          phoneNumber: formState.phoneNumber.trim(),
          status: formState.status,
        });
        setMessage("Doctor updated successfully.");
      }
      await loadDoctors();
      resetForm();
    } catch (err) {
      setError(err?.message || "Unable to save doctor.");
      console.error("Doctor save error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (doctor) => {
    const id = normalizeId(doctor);
    if (!id || !window.confirm("Delete this doctor permanently?")) return;

    try {
      await deleteDoctor(id);
      setMessage("Doctor removed successfully.");
      await loadDoctors();
      if (selectedDoctor && normalizeId(selectedDoctor) === id) {
        resetForm();
      }
    } catch (err) {
      setError(err?.message || "Unable to delete doctor.");
      console.error("Doctor delete error", err);
    }
  };

  const toggleStatus = async (doctor) => {
    const id = normalizeId(doctor);
    const nextStatus = doctor.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    try {
      await updateDoctor(id, { ...doctor, status: nextStatus });
      setMessage(`Doctor account ${nextStatus.toLowerCase()} successfully.`);
      await loadDoctors();
      if (selectedDoctor && normalizeId(selectedDoctor) === id) {
        setSelectedDoctor({ ...selectedDoctor, status: nextStatus });
      }
    } catch (err) {
      setError(err?.message || "Unable to update doctor status.");
      console.error("Doctor status error", err);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card title="Total Doctors" value={doctors.length} icon={<FaUserMd />} accent="bg-cyan-600" />
          <Card title="Active Doctors" value={doctors.filter((doc) => doc.status === "ACTIVE").length} icon={<FaToggleOn />} accent="bg-emerald-500" />
          <Card title="Inactive Doctors" value={doctors.filter((doc) => doc.status === "INACTIVE").length} icon={<FaToggleOff />} accent="bg-amber-500" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <section className="space-y-4 rounded-3xl bg-white p-6 shadow">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Doctor Management</h2>
                <p className="mt-2 text-slate-500">Search, edit, activate, and remove your provider records.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search doctors..."
                  className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 sm:w-72"
                />
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center justify-center rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <FaPlus className="mr-2" /> Add Doctor
                </button>
              </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-slate-200">
              <table className="w-full min-w-[720px] table-auto text-left">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Specialization</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDoctors.map((doctor) => {
                    const id = normalizeId(doctor);
                    return (
                      <tr key={id} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="px-4 py-3">{normalizeName(doctor)}</td>
                        <td className="px-4 py-3">{doctor.email || doctor.doctorEmail || "-"}</td>
                        <td className="px-4 py-3">{doctor.specialization || doctor.speciality || doctor.department || "General"}</td>
                        <td className="px-4 py-3 text-slate-700">{doctor.status || "ACTIVE"}</td>
                        <td className="px-4 py-3 space-x-2">
                          <button type="button" onClick={() => setSelectedDoctor(doctor)} className="rounded-2xl bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-500">
                            Edit
                          </button>
                          <button type="button" onClick={() => toggleStatus(doctor)} className="rounded-2xl bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400">
                            {doctor.status === "ACTIVE" ? "Deactivate" : "Activate"}
                          </button>
                          <button type="button" onClick={() => handleDelete(doctor)} className="rounded-2xl bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400">
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredDoctors.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-10 text-center text-slate-500">
                        No doctors matched your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">{formMode === "ADD" ? "Add New Doctor" : "Edit Doctor"}</h3>
                <p className="mt-2 text-slate-500">Keep provider records updated and secure.</p>
              </div>
              <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">{formMode}</div>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              {message && <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700">{message}</div>}
              {error && <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-700">{error}</div>}
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Doctor Name</span>
                <input
                  value={formState.doctorName}
                  onChange={(e) => setFormState((prev) => ({ ...prev, doctorName: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Dr. Angela Patel"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="doctor@hospital.com"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Specialization</span>
                <input
                  value={formState.specialization}
                  onChange={(e) => setFormState((prev) => ({ ...prev, specialization: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Cardiology"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Phone</span>
                <input
                  value={formState.phoneNumber}
                  onChange={(e) => setFormState((prev) => ({ ...prev, phoneNumber: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="+1 555 0100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Status</span>
                <select
                  value={formState.status}
                  onChange={(e) => setFormState((prev) => ({ ...prev, status: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-3xl bg-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Saving..." : formMode === "ADD" ? "Add Doctor" : "Update Doctor"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

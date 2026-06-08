import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaTrash, FaUserInjured, FaToggleOn, FaToggleOff } from "react-icons/fa";
import AdminLayout from "./AdminLayout";
import Card from "../../components/Cards/Card";
import { getPatients, updatePatient, deletePatient } from "../../services/patientService";

const normalizeId = (patient) => patient?.id || patient?._id || patient?.patientId || patient?.patient_id;
const normalizeName = (patient) => patient?.patientName || patient?.patient_name || patient?.name || "Unknown";

export default function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [formState, setFormState] = useState({
    patientName: "",
    email: "",
    phoneNumber: "",
    age: "",
    gender: "",
    status: "ACTIVE",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadPatients = async () => {
    try {
      const data = await getPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Unable to load patients", err);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      setFormState({
        patientName: normalizeName(selectedPatient),
        email: selectedPatient.email || selectedPatient.patientEmail || "",
        phoneNumber: selectedPatient.phoneNumber || selectedPatient.phone_number || "",
        age: selectedPatient.age ? String(selectedPatient.age) : "",
        gender: selectedPatient.gender || "",
        status: selectedPatient.status || "ACTIVE",
      });
    }
  }, [selectedPatient]);

  const filteredPatients = useMemo(() => {
    const term = search.trim().toLowerCase();
    return patients.filter((patient) => {
      const name = normalizeName(patient).toLowerCase();
      const email = String(patient.email || patient.patientEmail || "").toLowerCase();
      const phone = String(patient.phoneNumber || patient.phone_number || "").toLowerCase();
      return name.includes(term) || email.includes(term) || phone.includes(term);
    });
  }, [patients, search]);

  const savePatient = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (!selectedPatient || !selectedPatient._id && !selectedPatient.id) {
      setError("Select a patient to update.");
      setLoading(false);
      return;
    }

    if (!formState.patientName.trim() || !formState.email.trim()) {
      setError("Name and email are required.");
      setLoading(false);
      return;
    }

    try {
      const id = normalizeId(selectedPatient);
      await updatePatient(id, {
        patientName: formState.patientName.trim(),
        email: formState.email.trim(),
        phoneNumber: formState.phoneNumber.trim(),
        age: Number(formState.age) || undefined,
        gender: formState.gender,
        status: formState.status,
      });
      setMessage("Patient updated successfully.");
      await loadPatients();
    } catch (err) {
      setError(err?.message || "Unable to update patient.");
      console.error("Patient update error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (patient) => {
    const id = normalizeId(patient);
    if (!id || !window.confirm("Delete this patient permanently?")) return;

    try {
      await deletePatient(id);
      setMessage("Patient deleted successfully.");
      await loadPatients();
      if (selectedPatient && normalizeId(selectedPatient) === id) {
        setSelectedPatient(null);
      }
    } catch (err) {
      setError(err?.message || "Unable to delete patient.");
      console.error("Patient delete error", err);
    }
  };

  const toggleStatus = async (patient) => {
    const id = normalizeId(patient);
    const nextStatus = patient.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    try {
      await updatePatient(id, { ...patient, status: nextStatus });
      setMessage(`Patient account ${nextStatus.toLowerCase()} successfully.`);
      await loadPatients();
      if (selectedPatient && normalizeId(selectedPatient) === id) {
        setSelectedPatient({ ...selectedPatient, status: nextStatus });
      }
    } catch (err) {
      setError(err?.message || "Unable to update patient status.");
      console.error("Patient status error", err);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-3">
          <Card title="Total Patients" value={patients.length} icon={<FaUserInjured />} accent="bg-slate-800" />
          <Card title="Active Patients" value={patients.filter((patient) => patient.status === "ACTIVE").length} icon={<FaToggleOn />} accent="bg-emerald-500" />
          <Card title="Inactive Patients" value={patients.filter((patient) => patient.status === "INACTIVE").length} icon={<FaToggleOff />} accent="bg-amber-500" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <section className="rounded-3xl bg-white p-6 shadow">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Patient Management</h2>
                <p className="mt-2 text-slate-500">Search patient records, review details, and manage account status.</p>
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients..."
                className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 md:w-72"
              />
            </div>

            <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200">
              <table className="w-full min-w-[720px] text-left">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPatients.map((patient) => {
                    const id = normalizeId(patient);
                    return (
                      <tr key={id} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="px-4 py-3">{normalizeName(patient)}</td>
                        <td className="px-4 py-3">{patient.email || patient.patientEmail || "-"}</td>
                        <td className="px-4 py-3">{patient.phoneNumber || patient.phone_number || "-"}</td>
                        <td className="px-4 py-3">{patient.status || "ACTIVE"}</td>
                        <td className="px-4 py-3 space-x-2">
                          <button type="button" onClick={() => setSelectedPatient(patient)} className="rounded-2xl bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-500">
                            View
                          </button>
                          <button type="button" onClick={() => toggleStatus(patient)} className="rounded-2xl bg-amber-500 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-amber-400">
                            {patient.status === "ACTIVE" ? "Deactivate" : "Activate"}
                          </button>
                          <button type="button" onClick={() => handleDelete(patient)} className="rounded-2xl bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400">
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredPatients.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-4 py-10 text-center text-slate-500">
                        No patients matched your search.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow">
            <h3 className="text-xl font-semibold text-slate-900">Patient Details</h3>
            <p className="mt-2 text-slate-500">Update profile information and status for selected patients.</p>

            <form onSubmit={savePatient} className="mt-6 space-y-4">
              {message && <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700">{message}</div>}
              {error && <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-red-700">{error}</div>}
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Patient Name</span>
                <input
                  value={formState.patientName}
                  onChange={(e) => setFormState((prev) => ({ ...prev, patientName: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="Sarah Jones"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Email</span>
                <input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  placeholder="patient@hospital.com"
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
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Age</span>
                  <input
                    type="number"
                    value={formState.age}
                    onChange={(e) => setFormState((prev) => ({ ...prev, age: e.target.value }))}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                    placeholder="34"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Gender</span>
                  <select
                    value={formState.gender}
                    onChange={(e) => setFormState((prev) => ({ ...prev, gender: e.target.value }))}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
                  >
                    <option value="">Select gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>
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
                {loading ? "Updating..." : "Save Patient"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import AdminLayout from "./AdminLayout";
import Card from "../../components/Cards/Card";
import { getAppointments, cancelAppointment, updateAppointmentStatus } from "../../services/appointmentService";

const appointmentId = (appointment) => appointment?.appointmentId || appointment?.id || appointment?._id || appointment?.appointment_id;
const doctorName = (appointment) => appointment?.doctorName || appointment?.doctor_name || appointment?.doctor || "Doctor";
const patientName = (appointment) => appointment?.patientName || appointment?.patient_name || appointment?.patient || "Patient";
const appointmentStatus = (appointment) => appointment?.appointmentStatus || appointment?.appointment_status || appointment?.status || "Pending";
const appointmentDateValue = (appointment) => appointment?.appointmentDateTime || appointment?.appointment_date_time || appointment?.date || "";

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [doctorFilter, setDoctorFilter] = useState("");
  const [patientFilter, setPatientFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAppointments = async () => {
    try {
      const data = await getAppointments();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Unable to load appointments", err);
      setError("Unable to load appointments.");
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const filteredAppointments = useMemo(() => {
    const term = search.trim().toLowerCase();
    return appointments.filter((appointment) => {
      const doctor = doctorName(appointment).toLowerCase();
      const patient = patientName(appointment).toLowerCase();
      const status = appointmentStatus(appointment).toLowerCase();
      const item = `${doctor} ${patient} ${status}`;
      const matchesSearch = term ? item.includes(term) : true;
      const matchesDoctor = doctorFilter ? doctor === doctorFilter : true;
      const matchesPatient = patientFilter ? patient === patientFilter : true;
      const matchesStatus = statusFilter ? status === statusFilter : true;
      return matchesSearch && matchesDoctor && matchesPatient && matchesStatus;
    });
  }, [appointments, search, doctorFilter, patientFilter, statusFilter]);

  const uniqueDoctors = useMemo(() => [...new Set(appointments.map((appointment) => doctorName(appointment)))], [appointments]);
  const uniquePatients = useMemo(() => [...new Set(appointments.map((appointment) => patientName(appointment)))], [appointments]);
  const uniqueStatuses = useMemo(() => [...new Set(appointments.map((appointment) => appointmentStatus(appointment)))], [appointments]);

  const handleStatusUpdate = async (id, status) => {
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await updateAppointmentStatus(id, status);
      setAppointments((current) =>
        current.map((appointment) =>
          appointmentId(appointment) === id ? { ...appointment, appointmentStatus: status } : appointment,
        ),
      );
      setMessage(`Appointment status updated to ${status}.`);
    } catch (err) {
      setError(err?.message || "Unable to update appointment status.");
      console.error("Appointment status error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (item) => {
    const id = appointmentId(item);
    if (!id || !window.confirm("Cancel this appointment?")) return;
    setError("");
    setMessage("");
    setLoading(true);
    try {
      await cancelAppointment(id);
      setAppointments((current) => current.filter((appointment) => appointmentId(appointment) !== id));
      setMessage("Appointment cancelled successfully.");
    } catch (err) {
      setError(err?.message || "Unable to cancel appointment.");
      console.error("Appointment cancel error", err);
    } finally {
      setLoading(false);
    }
  };

  const upcomingCount = appointments.filter((appointment) => appointmentStatus(appointment).toLowerCase() === "booked" || appointmentStatus(appointment).toLowerCase() === "pending").length;
  const todayCount = appointments.filter((appointment) => {
    const value = appointmentDateValue(appointment);
    const date = new Date(value).toISOString().slice(0, 10);
    return date === new Date().toISOString().slice(0, 10);
  }).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-4">
          <Card title="Total Appointments" value={appointments.length} icon={<FaCheckCircle />} accent="bg-cyan-600" />
          <Card title="Today's Appointments" value={todayCount} icon={<FaSearch />} accent="bg-emerald-500" />
          <Card title="Pending Appointments" value={appointments.filter((appointment) => appointmentStatus(appointment).toLowerCase() === "pending").length} icon={<FaTimesCircle />} accent="bg-amber-500" />
          <Card title="Upcoming Requests" value={upcomingCount} icon={<FaCheckCircle />} accent="bg-slate-800" />
        </div>

        <section className="rounded-3xl bg-white p-6 shadow">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Appointment Management</h2>
              <p className="mt-2 text-slate-500">Filter appointments and update status for doctors and patients.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search appointments"
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              />
              <select
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              >
                <option value="">All Doctors</option>
                {uniqueDoctors.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <select
                value={patientFilter}
                onChange={(e) => setPatientFilter(e.target.value)}
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              >
                <option value="">All Patients</option>
                {uniquePatients.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              >
                <option value="">All Statuses</option>
                {uniqueStatuses.map((status) => (
                  <option key={status} value={status.toLowerCase()}>{status}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200">
            <table className="w-full min-w-[820px] text-left">
              <thead className="bg-slate-50 text-slate-700">
                <tr>
                  <th className="px-4 py-3">Appointment ID</th>
                  <th className="px-4 py-3">Date / Time</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appointment) => {
                  const id = appointmentId(appointment);
                  const status = appointmentStatus(appointment);
                  const doctor = doctorName(appointment);
                  const patient = patientName(appointment);
                  const dateValue = appointmentDateValue(appointment);
                  const dateLabel = dateValue ? new Date(dateValue).toLocaleString() : "-";
                  return (
                    <tr key={id} className="border-b border-slate-200 hover:bg-slate-50">
                      <td className="px-4 py-3">{id}</td>
                      <td className="px-4 py-3">{dateLabel}</td>
                      <td className="px-4 py-3">{doctor}</td>
                      <td className="px-4 py-3">{patient}</td>
                      <td className="px-4 py-3 capitalize">{status}</td>
                      <td className="px-4 py-3 space-x-2">
                        <button
                          type="button"
                          onClick={() => handleStatusUpdate(id, "APPROVED")}
                          disabled={loading}
                          className="rounded-2xl bg-emerald-500 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-400"
                        >
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCancel(appointment)}
                          disabled={loading}
                          className="rounded-2xl bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-400"
                        >
                          Cancel
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredAppointments.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-4 py-10 text-center text-slate-500">
                      No appointments matched your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {message && <div className="rounded-3xl bg-emerald-50 border border-emerald-200 p-4 text-emerald-700">{message}</div>}
        {error && <div className="rounded-3xl bg-red-50 border border-red-200 p-4 text-red-700">{error}</div>}
      </div>
    </AdminLayout>
  );
}

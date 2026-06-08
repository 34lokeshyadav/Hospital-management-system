import { useEffect, useMemo, useState } from "react";
import { FaUserMd, FaUserInjured, FaCalendarAlt, FaRegClock } from "react-icons/fa";
import AdminLayout from "./AdminLayout";
import Card from "../../components/Cards/Card";
import Table from "../../components/Tables/Tables";
import { getDoctors } from "../../services/doctorService";
import { getPatients } from "../../services/patientService";
import { getAppointments } from "../../services/appointmentService";

const normalizeAppointmentDate = (appointment) => {
  const value = appointment?.appointmentDateTime || appointment?.appointment_date_time || appointment?.date || "";
  return value ? new Date(value) : null;
};

const appointmentStatus = (appointment) => {
  return appointment?.appointmentStatus || appointment?.appointment_status || appointment?.status || "Pending";
};

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      setLoading(true);
      try {
        const [doctorData, patientData, appointmentData] = await Promise.all([
          getDoctors(),
          getPatients(),
          getAppointments(),
        ]);
        setDoctors(Array.isArray(doctorData) ? doctorData : []);
        setPatients(Array.isArray(patientData) ? patientData : []);
        setAppointments(Array.isArray(appointmentData) ? appointmentData : []);
      } catch (error) {
        console.error("Failed to load admin dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const todayKey = new Date().toISOString().slice(0, 10);

  const todaysAppointments = useMemo(
    () =>
      appointments.filter((appointment) => {
        const date = normalizeAppointmentDate(appointment);
        return date ? date.toISOString().slice(0, 10) === todayKey : false;
      }).length,
    [appointments, todayKey],
  );

  const pendingAppointments = useMemo(
    () =>
      appointments.filter((appointment) => {
        const status = appointmentStatus(appointment).toLowerCase();
        return !["approved", "completed", "cancelled", "confirmed"].includes(status);
      }).length,
    [appointments],
  );

  const recentAppointments = appointments.slice(0, 5).map((appointment) => ({
    id: appointment?.appointmentId || appointment?.id || appointment?._id || "-",
    doctor: appointment?.doctorName || appointment?.doctor || appointment?.doctor_name || "-",
    patient: appointment?.patientName || appointment?.patient || appointment?.patient_name || "-",
    status: appointmentStatus(appointment),
    date: normalizeAppointmentDate(appointment)?.toLocaleString() || "-",
  }));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="grid gap-6 xl:grid-cols-4">
          <Card title="Total Doctors" value={doctors.length} icon={<FaUserMd />} accent="bg-cyan-600" />
          <Card title="Total Patients" value={patients.length} icon={<FaUserInjured />} accent="bg-emerald-500" />
          <Card title="Total Appointments" value={appointments.length} icon={<FaCalendarAlt />} accent="bg-slate-800" />
          <Card title="Today's Appointments" value={todaysAppointments} icon={<FaRegClock />} accent="bg-amber-500" />
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <section className="rounded-3xl bg-white p-6 shadow">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Admin Dashboard</h2>
                <p className="mt-2 text-slate-500">Overview of doctors, patients, and appointment workflow for the hospital.</p>
              </div>
              <div className="rounded-3xl bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {loading ? "Loading stats..." : `${pendingAppointments} pending appointments`}
              </div>
            </div>

            <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200">
              <Table
                columns={["Appointment ID", "Doctor", "Patient", "Status", "Date"]}
                data={recentAppointments}
              />
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow">
            <h3 className="text-xl font-semibold text-slate-900">Quick Summary</h3>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Appointments due today</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{todaysAppointments}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Pending approval</p>
                <p className="mt-3 text-3xl font-semibold text-slate-900">{pendingAppointments}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </AdminLayout>
  );
}

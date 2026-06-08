import { useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Card from "../../components/Cards/Card";
import Table from "../../components/Tables/Tables";
import Chart from "../../components/Charts/Chart";
import { AuthContext } from "../../context/AuthContext";
import { FaUserMd, FaCalendarAlt, FaNotesMedical, FaClipboardList, FaFileMedical, FaCalendarCheck } from "react-icons/fa";

export default function DoctorDashboard() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const rawDoctorName =
    user?.doctorName ||
    user?.doctor_name ||
    user?.name ||
    user?.fullName ||
    user?.firstName ||
    user?.first_name ||
    user?.username ||
    "Doctor";
  const displayName = rawDoctorName.toString().trim().replace(/^Dr\.?\s*/i, "");

  const [stats, setStats] = useState([
    { title: "Today's Appointments", value: 0, icon: <FaCalendarAlt />, accent: "bg-cyan-500" },
    { title: "Patients", value: 0, icon: <FaUserMd />, accent: "bg-indigo-500" },
    { title: "Records Updated", value: 0, icon: <FaNotesMedical />, accent: "bg-emerald-500" },
  ]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    let mounted = true;
    const loadStats = async () => {
      try {
        const [{ getPatients }, { getAppointments }] = [
          await import("../../services/patientService"),
          await import("../../services/appointmentService"),
        ];

        const patients = (await getPatients()) || [];
        const appointments = (await getAppointments()) || [];

        // derive records updated as number of patients whose status is not 'Stable'
        const recordsUpdated = patients.filter((p) => (p.status || "").toLowerCase() !== "stable").length;

        if (!mounted) return;

        setStats([
          { title: "Today's Appointments", value: appointments.length || 0, icon: <FaCalendarAlt />, accent: "bg-cyan-500" },
          { title: "Patients", value: patients.length || 0, icon: <FaUserMd />, accent: "bg-indigo-500" },
          { title: "Records Updated", value: recordsUpdated || 0, icon: <FaNotesMedical />, accent: "bg-emerald-500" },
        ]);
      } catch (err) {
        console.error("Failed to load stats:", err);
        if (mounted) setStatsError("Unable to load dashboard stats");
      } finally {
        if (mounted) setLoadingStats(false);
      }
    };

    loadStats();
    return () => {
      mounted = false;
    };
  }, []);

  const tableColumns = ["Patient", "Condition", "Status"];
  const tableData = [
    { Patient: "John Doe", Condition: "Flu", Status: "Checked" },
    { Patient: "Jane Smith", Condition: "Diabetes", Status: "Pending" },
    { Patient: "Michael Lee", Condition: "Cardiac", Status: "Upcoming" },
  ];

  const chartData = [
    { name: "Mon", value: 5 },
    { name: "Tue", value: 8 },
    { name: "Wed", value: 6 },
    { name: "Thu", value: 10 },
    { name: "Fri", value: 7 },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 overflow-x-hidden">
      <div className="flex min-h-screen overflow-hidden min-w-0">
        <Sidebar role="DOCTOR" />
        <div className="flex-1 flex flex-col overflow-auto min-w-0">
          <Navbar user={user} />

          <main className="p-6 space-y-6 max-w-full">
            <section className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl overflow-hidden border border-white/10 min-w-0">
              <div className="p-8 md:flex md:items-center md:justify-between min-w-0">
                <div className="max-w-2xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Doctor Dashboard</p>
                  <h1 className="mt-4 text-4xl font-semibold leading-tight">Welcome back, Dr. {displayName}</h1>
                  <p className="mt-4 max-w-xl text-slate-200">Manage your appointments, patient records, and clinical analytics from a clean modern dashboard.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                    onClick={() => navigate("/appointment")}
                    className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
                  >
                    New Appointment
                  </button>
                  <button
                    onClick={() => navigate("/doctor/patients")}
                    className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white hover:bg-white/20"
                  >
                    Patient List
                  </button>
                  </div>
                </div>

                <div className="mt-8 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {stats.map((item, idx) => (
                    <div key={idx} className="rounded-3xl bg-white/10 p-5 ring-1 ring-white/10 backdrop-blur-xl min-w-0">
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-300">{item.title}</p>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <span className="text-3xl font-semibold">{item.value}</span>
                        <span className={`h-12 w-12 rounded-3xl flex items-center justify-center text-white ${item.accent}`}>{item.icon}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-6">
              <div className="grid gap-6 lg:grid-cols-3">
                <Card
                  title="Appointment Management"
                  value="Manage bookings"
                  subtitle="Create, update, and monitor your clinic appointments."
                  icon={<FaCalendarCheck />}
                  accent="bg-cyan-500"
                />
                <Card
                  title="Patient Records"
                  value="Quick access"
                  subtitle="View patient history, conditions, and chart notes."
                  icon={<FaUserMd />}
                  accent="bg-indigo-500"
                />
                <Card
                  title="Prescription Management"
                  value="Review plans"
                  subtitle="Approve medications and manage refill requests."
                  icon={<FaFileMedical />}
                  accent="bg-emerald-500"
                />
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.3fr_0.9fr] min-w-0">
              <div className="space-y-6 sticky top-20 self-start min-w-0">
                <div className="grid gap-6 sm:grid-cols-3 min-w-0">
                  {stats.map((item, idx) => (
                    <Card key={idx} title={item.title} value={item.value} icon={item.icon} accent={item.accent} />
                  ))}
                </div>

                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] min-w-0">
                  <div className="bg-white rounded-[2rem] p-6 shadow-lg border border-slate-200 min-w-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-semibold">Recent Patients</h2>
                        <p className="text-sm text-slate-500">Latest clinical cases and follow-ups</p>
                      </div>
                      <button className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">Export</button>
                    </div>
                    <div className="mt-6 overflow-x-auto">
                      <Table columns={tableColumns} data={tableData} />
                    </div>
                  </div>

                  <div className="bg-white rounded-[2rem] p-6 shadow-lg border border-slate-200 min-w-0">
                    <Chart data={chartData} />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-[2rem] p-6 shadow-lg border border-slate-200 min-w-0">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold">Today’s Tasks</h2>
                      <p className="text-sm text-slate-500">Keep your day productive.</p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">3 items</span>
                  </div>
                  <ul className="mt-5 space-y-4">
                    <li className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                      <div>
                        <p className="font-semibold">Review lab reports</p>
                        <p className="text-sm text-slate-500">2 new reports available</p>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm text-emerald-800">Done</span>
                    </li>
                    <li className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                      <div>
                        <p className="font-semibold">Call patient follow-up</p>
                        <p className="text-sm text-slate-500">Scheduled for 3:30 PM</p>
                      </div>
                      <span className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800">Pending</span>
                    </li>
                    <li className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                      <div>
                        <p className="font-semibold">Update medical records</p>
                        <p className="text-sm text-slate-500">13 records left</p>
                      </div>
                      <span className="rounded-full bg-sky-100 px-3 py-1 text-sm text-sky-800">In progress</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-[2rem] p-6 shadow-lg border border-slate-200 min-w-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold">Medical Reports Review</h2>
                      <p className="mt-2 text-sm text-slate-500">Review the latest radiology and lab results.</p>
                    </div>
                  </div>
                  <ul className="mt-6 space-y-4">
                    <li className="rounded-3xl bg-slate-50 p-4">
                      <p className="font-semibold">MRI scan - John Doe</p>
                      <p className="text-sm text-slate-500">Awaiting approval for treatment recommendation.</p>
                    </li>
                    <li className="rounded-3xl bg-slate-50 p-4">
                      <p className="font-semibold">Blood panel - Jane Smith</p>
                      <p className="text-sm text-slate-500">Key indicators show improvement.</p>
                    </li>
                    <li className="rounded-3xl bg-slate-50 p-4">
                      <p className="font-semibold">Cardiac report - Michael Lee</p>
                      <p className="text-sm text-slate-500">Review changes and update prescription.</p>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

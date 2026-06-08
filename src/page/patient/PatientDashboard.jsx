import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Card from "../../components/Cards/Card";
import AIChat from "../../components/AIChat/AIChat";
import { AuthContext } from "../../context/AuthContext";
import { FaCalendarAlt, FaHistory, FaPrescriptionBottleAlt, FaFileMedical, FaBookMedical, FaUserCircle, FaBell, FaPhoneAlt } from "react-icons/fa";

export default function PatientDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const rawName =
    user?.name || user?.fullName || user?.firstName || user?.first_name || user?.username || "Patient";
  const displayName = rawName.toString().trim();

  const stats = [
    { title: "Upcoming Appointments", value: 2, icon: <FaCalendarAlt />, accent: "bg-cyan-500" },
    { title: "Total Appointments", value: 8, icon: <FaHistory />, accent: "bg-indigo-500" },
    { title: "Prescriptions", value: 4, icon: <FaPrescriptionBottleAlt />, accent: "bg-emerald-500" },
    { title: "Medical Reports", value: 3, icon: <FaFileMedical />, accent: "bg-sky-500" },
  ];

  const upcomingAppointments = [
    { date: "May 12", doctor: "Dr. Mehta", time: "10:00 AM", status: "Confirmed" },
    { date: "May 18", doctor: "Dr. Kapoor", time: "2:30 PM", status: "Scheduled" },
  ];

  const appointmentHistory = [
    { date: "Apr 28", doctor: "Dr. Sharma", status: "Completed" },
    { date: "Apr 15", doctor: "Dr. Reddy", status: "Completed" },
  ];

  const prescriptions = [
    { title: "Blood Pressure", date: "Apr 30", status: "Active" },
    { title: "Diabetes Care", date: "Mar 22", status: "Refill Due" },
  ];

  const medicalReports = [
    { title: "Blood Test", date: "May 01", status: "Available" },
    { title: "X-ray", date: "Apr 20", status: "Reviewed" },
  ];

  const notifications = [
    { text: "Appointment confirmed with Dr. Mehta.", time: "2h ago" },
    { text: "New lab report is ready.", time: "1d ago" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center p-6">
        <div className="rounded-[2rem] bg-white p-10 shadow-xl border border-slate-200 text-center">
          <p className="text-xl font-semibold text-slate-900">Loading dashboard...</p>
          <p className="mt-2 text-slate-500">Preparing your patient experience.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center p-6">
        <div className="rounded-[2rem] bg-white p-10 shadow-xl border border-rose-200 text-center">
          <p className="text-xl font-semibold text-slate-900">Unable to load dashboard</p>
          <p className="mt-2 text-slate-500">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-white hover:bg-cyan-400"
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }

  return (
      <div className="min-h-screen bg-slate-100 text-slate-900 overflow-x-hidden">
      <div className="flex min-h-screen overflow-hidden min-w-0">
        <Sidebar role="PATIENT" />
        <div className="flex-1 flex flex-col overflow-auto min-w-0">
          <Navbar user={user} />

          <main className="p-6 space-y-6 max-w-full">
            <section className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl overflow-hidden border border-white/10 min-w-0">
              <div className="p-8 md:flex md:items-center md:justify-between min-w-0">
                <div className="max-w-2xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Patient Dashboard</p>
                  <h1 className="mt-4 text-4xl font-semibold leading-tight">Welcome back, {displayName}</h1>
                  <p className="mt-4 max-w-xl text-slate-200">Track your appointments, prescriptions, and medical reports from one patient-first dashboard.</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      onClick={() => navigate("/patient/appointments")}
                      className="rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 hover:bg-cyan-300"
                    >
                      Book Appointment
                    </button>
                    <button
                      onClick={() => navigate("/profile")}
                      className="rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white hover:bg-white/20"
                    >
                      My Profile
                    </button>
                  </div>
                </div>

                <div className="mt-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {stats.map((item, idx) => (
                    <div key={idx} className="flex h-full flex-col justify-between rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{item.title}</p>
                        <p className="mt-5 text-3xl font-semibold text-slate-900">{item.value}</p>
                      </div>
                      <div className={`mt-6 flex h-14 w-14 items-center justify-center rounded-3xl text-white ${item.accent}`}>
                        {item.icon}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className="grid gap-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-cyan-100 text-cyan-700 text-2xl shadow-sm">
                      <FaUserCircle />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">My Profile</h2>
                      <p className="mt-1 text-sm text-slate-500">Personal details and contact information.</p>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 flex-1">
                    <div className="rounded-[20px] bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">Name</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">{displayName}</p>
                    </div>
                    <div className="rounded-[20px] bg-slate-50 p-4">
                      <p className="text-sm text-slate-500">Email</p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">{user?.email || "N/A"}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate("/profile")}
                    className="mt-4 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Edit Profile
                  </button>
                </article>

                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-indigo-100 text-indigo-700 text-2xl shadow-sm">
                      <FaBookMedical />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">Book Appointment</h2>
                      <p className="mt-1 text-sm text-slate-500">Choose a doctor and book your next visit.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    <p className="rounded-[20px] bg-slate-50 p-4 text-slate-600">Manage your care with easy appointment scheduling and follow-up reminders.</p>
                    <button
                      onClick={() => navigate("/appointment")}
                      className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
                    >
                      Schedule Now
                    </button>
                  </div>
                </article>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">Upcoming Appointments</h2>
                      <p className="mt-1 text-sm text-slate-500">Stay prepared for your next visit.</p>
                    </div>
                    <span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-700">{upcomingAppointments.length} upcoming</span>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    {upcomingAppointments.map((item, idx) => (
                      <div key={idx} className="rounded-[20px] bg-slate-50 p-4 shadow-sm border border-slate-200">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-base font-semibold text-slate-900">{item.doctor}</p>
                            <p className="mt-1 text-sm text-slate-500">{item.date} · {item.time}</p>
                          </div>
                          <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">{item.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div>
                    <h2 className="text-2xl font-semibold text-slate-900">Appointment History</h2>
                    <p className="mt-1 text-sm text-slate-500">Review completed visits and follow-ups.</p>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    {appointmentHistory.map((item, idx) => (
                      <div key={idx} className="rounded-[20px] bg-slate-50 p-4 shadow-sm border border-slate-200">
                        <p className="text-base font-semibold text-slate-900">{item.doctor}</p>
                        <p className="mt-1 text-sm text-slate-500">{item.date} · {item.status}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-emerald-100 text-emerald-700 text-2xl shadow-sm">
                      <FaPrescriptionBottleAlt />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">My Prescriptions</h2>
                      <p className="mt-1 text-sm text-slate-500">Active medications and refill reminders.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    {prescriptions.map((item, idx) => (
                      <div key={idx} className="rounded-[20px] bg-slate-50 p-4 shadow-sm border border-slate-200">
                        <p className="text-base font-semibold text-slate-900">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{item.date} · {item.status}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-sky-100 text-sky-700 text-2xl shadow-sm">
                      <FaFileMedical />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">Medical Reports</h2>
                      <p className="mt-1 text-sm text-slate-500">Latest test results and chart summaries.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    {medicalReports.map((item, idx) => (
                      <div key={idx} className="rounded-[20px] bg-slate-50 p-4 shadow-sm border border-slate-200">
                        <p className="text-base font-semibold text-slate-900">{item.title}</p>
                        <p className="mt-1 text-sm text-slate-500">{item.date} · {item.status}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-violet-100 text-violet-700 text-2xl shadow-sm">
                      <FaBell />
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold text-slate-900">Notifications</h2>
                      <p className="mt-1 text-sm text-slate-500">Important updates for your care.</p>
                    </div>
                  </div>
                  <div className="mt-6 flex-1 space-y-4">
                    {notifications.map((item, idx) => (
                      <div key={idx} className="rounded-[20px] bg-slate-50 p-4 shadow-sm border border-slate-200">
                        <p className="text-sm font-semibold text-slate-900">{item.text}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.time}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="flex h-full flex-col rounded-[20px] border border-slate-200/80 bg-white p-6 shadow-sm">
                  <div>
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-amber-100 text-amber-700 text-2xl shadow-sm">
                        <FaPhoneAlt />
                      </div>
                      <div>
                        <h2 className="text-2xl font-semibold text-slate-900">AI Health Assistant</h2>
                        <p className="mt-1 text-sm text-slate-500">Chat with hospital support, view doctors, and manage your care.</p>
                      </div>
                    </div>
                    <div className="mt-4 rounded-[20px] bg-slate-50 p-4 border border-slate-200">
                      <p className="text-sm font-semibold text-slate-900">What you can ask:</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-600">
                        <li>• Appointment scheduling</li>
                        <li>• Doctor availability</li>
                        <li>• Report downloads</li>
                        <li>• Health FAQs</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 flex-1">
                    <AIChat />
                  </div>
                  <div className="mt-6 rounded-[20px] bg-slate-50 p-4 border border-slate-200">
                    <p className="text-sm font-semibold text-slate-900">Emergency Contact</p>
                    <p className="mt-2 text-sm text-slate-600">Reach out quickly when you need urgent help.</p>
                    <div className="mt-4 space-y-2 text-sm text-slate-600">
                      <p><span className="font-semibold text-slate-900">Contact:</span> +91 98765 43210</p>
                      <p><span className="font-semibold text-slate-900">Support:</span> emergency@hospital.com</p>
                      <p><span className="font-semibold text-slate-900">Available:</span> 24 / 7</p>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

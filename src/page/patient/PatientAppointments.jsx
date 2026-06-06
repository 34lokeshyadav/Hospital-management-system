import { useContext } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";

const demoAppointments = [
  { id: "A-001", doctor: "Dr. Patel", date: "2026-05-25", time: "10:00 AM", status: "Confirmed" },
  { id: "A-002", doctor: "Dr. Lee", date: "2026-05-28", time: "02:30 PM", status: "Pending" },
  { id: "A-003", doctor: "Dr. Singh", date: "2026-06-02", time: "09:00 AM", status: "Confirmed" },
];

export default function PatientAppointments() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar role={user?.role || "PATIENT"} />
        <div className="flex-1">
          <Navbar user={user} />
          <main className="p-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl border border-slate-200">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Appointments</p>
                  <h1 className="mt-3 text-3xl font-semibold text-slate-900">Your upcoming visits</h1>
                  <p className="mt-2 text-slate-500">Review scheduled appointments and stay ready for your next consultation.</p>
                </div>
                <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">{demoAppointments.length} appointments</span>
              </div>

              <div className="mt-8 overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-[0.2em] text-xs">
                    <tr>
                      <th className="px-4 py-3">Appointment ID</th>
                      <th className="px-4 py-3">Doctor</th>
                      <th className="px-4 py-3">Date</th>
                      <th className="px-4 py-3">Time</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {demoAppointments.map((appointment) => (
                      <tr key={appointment.id} className="transition hover:bg-slate-50">
                        <td className="px-4 py-4 text-slate-700 font-medium">{appointment.id}</td>
                        <td className="px-4 py-4 text-slate-700">{appointment.doctor}</td>
                        <td className="px-4 py-4 text-slate-700">{appointment.date}</td>
                        <td className="px-4 py-4 text-slate-700">{appointment.time}</td>
                        <td className="px-4 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${appointment.status === "Confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                            {appointment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

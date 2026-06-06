import { useContext } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";

const demoRecords = [
  { id: "R-101", doctor: "Dr. Patel", condition: "Asthma", lastVisit: "2026-04-12", status: "Stable" },
  { id: "R-102", doctor: "Dr. Lee", condition: "Diabetes", lastVisit: "2026-04-20", status: "Under Review" },
  { id: "R-103", doctor: "Dr. Singh", condition: "Hypertension", lastVisit: "2026-04-29", status: "Follow-up" },
];

export default function MedicalRecords() {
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
                  <p className="text-sm uppercase tracking-[0.3em] text-emerald-500">Medical Records</p>
                  <h1 className="mt-3 text-3xl font-semibold text-slate-900">Your health history</h1>
                  <p className="mt-2 text-slate-500">Browse your medical record summaries and recent follow-up recommendations.</p>
                </div>
                <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">{demoRecords.length} records</span>
              </div>

              <div className="mt-8 space-y-4">
                {demoRecords.map((record) => (
                  <div key={record.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Record ID</p>
                        <h2 className="mt-2 text-xl font-semibold text-slate-900">{record.id}</h2>
                        <p className="mt-1 text-sm text-slate-600">{record.condition}</p>
                      </div>
                      <div className="space-y-2 text-slate-700 text-right">
                        <p>Doctor: {record.doctor}</p>
                        <p>Last visit: {record.lastVisit}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">Status: {record.status}</span>
                      <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-400">View details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

import { useContext, useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";
import { getAppointments } from "../../services/appointmentService";

export default function Schedule() {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // surface any uncaught errors so the UI doesn't stay blank
    const onError = (event) => {
      try {
        const msg = event?.message || (event?.error && event.error.message) || String(event);
        setError(`Error: ${msg}`);
      } catch (e) {
        setError("An unknown error occurred.");
      }
    };

    const onRejection = (event) => {
      try {
        const reason = event?.reason || event;
        const msg = reason?.message || String(reason);
        setError(`Unhandled rejection: ${msg}`);
      } catch (e) {
        setError("An unknown promise rejection occurred.");
      }
    };
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);

    let mounted = true;
    const load = async () => {
      setLoading(true);
      try {
        const data = await getAppointments();
        if (!mounted) return;

        // data may be wrapped or be an array directly
        const list = Array.isArray(data) ? data : data?.data || [];

        // Filter for the currently logged-in doctor (if role is DOCTOR)
        const uid = user?.id || user?.doctorId || user?.userId || user?.idNumber;
        let filtered = list;
        if (user?.role === "DOCTOR") {
          filtered = list.filter((a) => {
            const did = a?.doctor?.doctorId || a?.doctor?.id || a?.doctor?._id || a?.doctor_doctorid || a?.doctorid || (a?.doctor && (a.doctor));
            return String(did) === String(uid) || String(a?.doctor?.id) === String(uid);
          });
        } else if (user?.role === "PATIENT") {
          filtered = list.filter((a) => {
            const pid = a?.patient?.patientId || a?.patient?.id || a?.patient?._id || a?.patient_patientid || a?.patientid;
            return String(pid) === String(uid);
          });
        }

        setAppointments(filtered || []);
      } catch (err) {
        console.error("Failed to load appointments", err);
        setError(err?.response?.data?.message || err.message || "Failed to load appointments");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();
    return () => {
      mounted = false;
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar role={user?.role || "DOCTOR"} />
        <div className="flex-1">
          <Navbar user={user} />
          <main className="p-6">
            <div className="rounded-[2rem] bg-white p-8 shadow-2xl border border-slate-200">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Schedule</p>
                  <h1 className="mt-3 text-3xl font-semibold text-slate-900">Your schedule</h1>
                  <p className="mt-2 text-slate-500">View booked appointments for your account.</p>
                </div>
                <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">{appointments.length} appointments</span>
              </div>

              <div className="mt-8">
                {loading && <p className="text-slate-600">Loading appointments...</p>}
                {!loading && error && <p className="text-red-600">{error}</p>}

                {!loading && !error && appointments.length === 0 && (
                  <div className="py-8 text-center text-slate-600">No appointments booked.</div>
                )}

                {!loading && !error && appointments.length > 0 && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                      <thead className="bg-slate-50 text-slate-500 uppercase tracking-[0.2em] text-xs">
                        <tr>
                          <th className="px-4 py-3">Appointment ID</th>
                          <th className="px-4 py-3">Doctor</th>
                          <th className="px-4 py-3">Patient</th>
                          <th className="px-4 py-3">Date & Time</th>
                          <th className="px-4 py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {appointments.map((a, idx) => {
                          const id = a?.appointmentId || a?.id || a?.appointment_id || a?.appointmentId || a?.appointment_id;
                          const doctor = a?.doctor?.fullName || a?.doctor?.name || a?.doctor?.doctorName || a?.doctor || a?.doctor_doctorid || a?.doctorid;
                          const patient = a?.patient?.fullName || a?.patient?.name || a?.patient || a?.patient_patientid || a?.patientid;
                          const dt = a?.appointmentDateTime || a?.appointment_date_time || a?.appointmentDateTime;
                          const status = a?.appointmentStatus || a?.appointment_status || (a?.status?.toString && a.status) || a?.appointmentStatus;
                          return (
                            <tr key={id || idx} className="transition hover:bg-slate-50">
                              <td className="px-4 py-4 text-slate-700 font-medium">{id}</td>
                              <td className="px-4 py-4 text-slate-700">{doctor}</td>
                              <td className="px-4 py-4 text-slate-700">{patient}</td>
                              <td className="px-4 py-4 text-slate-700">{dt}</td>
                              <td className="px-4 py-4">
                                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${String(status).toLowerCase() === "completed" || String(status).toLowerCase() === "confirmed" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                                  {String(status)}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

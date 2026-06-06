import { useEffect, useState, useContext } from "react";
import { FaHeartbeat, FaCalendarCheck, FaUserMd, FaSearch } from "react-icons/fa";
import { getPatients } from "../../services/patientService";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";

const getPatientDisplayName = (patient) => {
  if (!patient || typeof patient !== "object") return "Unknown Patient";
  const fullName = [
    patient.name,
    patient.fullName,
    patient.patientName,
    patient.patient_name,
    patient.firstName,
    patient.first_name,
    patient.fname,
    [patient.lastName, patient.last_name, patient.lname].filter(Boolean).join(" "),
  ]
    .flat()
    .filter(Boolean)
    .join(" ")
    .trim();

  if (fullName) return fullName;
  if (patient.email) return patient.email;
  if (patient.username) return patient.username;
  return "Unknown Patient";
};

const getPatientIdentifier = (patient) => {
  if (!patient || typeof patient !== "object") return "";
  return (
    patient.patientId ||
    patient.id ||
    patient._id ||
    patient.patient_id ||
    patient.patientID ||
    ""
  );
};

const fallbackPatients = [
  { id: "P-101", name: "Emma Watson", email: "emma.w@hospital.com", phone: "+1 555 0111", condition: "Asthma", status: "Active" },
  { id: "P-102", name: "Liam Carter", email: "liam.c@hospital.com", phone: "+1 555 0234", condition: "Diabetes", status: "Under Review" },
  { id: "P-103", name: "Sophia Nguyen", email: "sophia.n@hospital.com", phone: "+1 555 0456", condition: "Hypertension", status: "Stable" },
  { id: "P-104", name: "Noah Patel", email: "noah.p@hospital.com", phone: "+1 555 0789", condition: "Cardiac", status: "Follow-up" },
];

export default function PatientList() {
  const { user } = useContext(AuthContext);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [useFallback, setUseFallback] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loadPatients = async () => {
      try {
        const response = await getPatients();
        if (response && response.length > 0) {
          setPatients(response);
        } else {
          setUseFallback(true);
          setPatients(fallbackPatients);
        }
      } catch (err) {
        setError("Unable to load patient list. Showing a sample list instead.");
        console.error(err);
        setUseFallback(true);
        setPatients(fallbackPatients);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, []);

  const filteredPatients = patients.filter((patient) => {
    const name = getPatientDisplayName(patient).toLowerCase();
    const email = (patient.email || "").toLowerCase();
    const phone = (patient.phone || "").toLowerCase();
    const condition = (patient.condition || "").toLowerCase();
    const search = searchTerm.toLowerCase();

    return (
      name.includes(search) ||
      email.includes(search) ||
      phone.includes(search) ||
      condition.includes(search)
    );
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="flex min-h-screen">
        <Sidebar role="DOCTOR" />
        <div className="flex-1">
          <Navbar user={user} />
          <main className="p-6">
            <section className="mb-6 rounded-[2rem] bg-slate-900/80 p-8 shadow-2xl ring-1 ring-white/10 backdrop-blur-xl">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Patient Management</p>
                  <h1 className="mt-4 text-4xl font-semibold text-white">Doctor Patient List</h1>
                  <p className="mt-3 max-w-xl text-slate-300">Monitor patient records, review conditions, and access fast care insights with a modern dashboard experience.</p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="rounded-3xl bg-slate-800/90 p-5 shadow-xl ring-1 ring-white/10">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total patients</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{patients.length || fallbackPatients.length}</p>
                  </div>
                  <div className="rounded-3xl bg-slate-800/90 p-5 shadow-xl ring-1 ring-white/10">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Active cases</p>
                    <p className="mt-3 text-3xl font-semibold text-white">{patients.filter((p) => p.status !== "Stable").length}</p>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="w-full sm:max-w-md">
                  <div className="relative">
                    <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search patients"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full rounded-full border border-slate-700 bg-slate-950/80 py-3 pl-12 pr-4 text-slate-100 outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/20"
                    />
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex items-center gap-3 rounded-3xl bg-cyan-500/10 px-4 py-3 text-cyan-300 ring-1 ring-cyan-400/20">
                    <FaHeartbeat className="h-5 w-5" /> <span>Vital insights</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-3xl bg-emerald-500/10 px-4 py-3 text-emerald-300 ring-1 ring-emerald-400/20">
                    <FaCalendarCheck className="h-5 w-5" /> <span>Follow-ups</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
              <div className="space-y-6">
                <div className="rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-200">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">Patient Records</h2>
                      <p className="mt-1 text-sm text-slate-500">A clean overview of your most recent patient cases.</p>
                    </div>
                    <span className="rounded-full bg-cyan-100 px-4 py-2 text-sm font-semibold text-cyan-700">{filteredPatients.length} of {patients.length || fallbackPatients.length} patients</span>
                  </div>

                  {loading ? (
                    <div className="mt-8 text-slate-600">Loading patients...</div>
                  ) : filteredPatients.length === 0 ? (
                    <div className="mt-8 text-center text-slate-600">
                      {searchTerm ? "No patients match your search." : "No patients found."}
                    </div>
                  ) : (
                    <div className="mt-8 grid gap-4">
                      {filteredPatients.map((patient) => (
                        <div key={patient.id || patient.patientId || patient._id} className="rounded-[1.5rem] border border-slate-200/70 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{getPatientIdentifier(patient)}</p>
                              <h3 className="mt-2 text-2xl font-semibold text-slate-900">{getPatientDisplayName(patient)}</h3>
                              <p className="mt-2 text-sm text-slate-600">{patient.condition || "General Checkup"}</p>
                            </div>
                            <div className="space-y-2 text-right">
                              <p className="text-sm text-slate-500">{patient.email || "no-email@hospital.com"}</p>
                              <p className="text-sm text-slate-500">{patient.phone || "N/A"}</p>
                            </div>
                          </div>
                          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm">
                            <span className="rounded-full bg-slate-900/5 px-3 py-2 text-slate-700">Status: {patient.status || "Active"}</span>
                            <span className="rounded-full bg-cyan-500/10 px-3 py-2 text-cyan-700">Care plan</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <aside className="space-y-6">
                <div className="rounded-[2rem] bg-slate-900/95 p-6 shadow-2xl ring-1 ring-white/10 text-slate-100">
                  <h2 className="text-xl font-semibold">Quick stats</h2>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between rounded-3xl bg-slate-800/80 p-4">
                      <div>
                        <p className="text-sm text-slate-400">Critical cases</p>
                        <p className="mt-2 text-2xl font-semibold text-white">4</p>
                      </div>
                      <FaUserMd className="h-6 w-6 text-cyan-300" />
                    </div>
                    <div className="flex items-center justify-between rounded-3xl bg-slate-800/80 p-4">
                      <div>
                        <p className="text-sm text-slate-400">Follow-ups today</p>
                        <p className="mt-2 text-2xl font-semibold text-white">12</p>
                      </div>
                      <FaCalendarCheck className="h-6 w-6 text-emerald-300" />
                    </div>
                    <div className="flex items-center justify-between rounded-3xl bg-slate-800/80 p-4">
                      <div>
                        <p className="text-sm text-slate-400">New admissions</p>
                        <p className="mt-2 text-2xl font-semibold text-white">3</p>
                      </div>
                      <FaHeartbeat className="h-6 w-6 text-pink-300" />
                    </div>
                  </div>
                </div>

                {error && (
                  <div className="rounded-[1.5rem] bg-rose-50 p-5 text-sm text-rose-700 ring-1 ring-rose-200">
                    <p className="font-semibold">Note</p>
                    <p className="mt-2">{error}</p>
                  </div>
                )}
              </aside>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

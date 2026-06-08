import { useContext, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { bookAppointment } from "../../services/appointmentService";
import { getDoctors } from "../../services/doctorService";
import { getPatients } from "../../services/patientService";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import { AuthContext } from "../../context/AuthContext";

const getFirstStringField = (obj) => {
  if (!obj || typeof obj !== "object") return "";
  return Object.keys(obj)
    .sort()
    .map((key) => obj[key])
    .find((value) => typeof value === "string" && value.trim())
    ?.trim() || "";
};

const getPatientLabel = (patient) => {
  const fullName = [
    patient.name,
    patient.fullName,
    patient.patientName,
    patient.patient_name,
    patient.firstName,
    patient.first_name,
    patient.fname,
    patient.lastName,
    patient.last_name,
    patient.lname,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (fullName) return fullName;
  if (patient.email) return patient.email;
  if (patient.username) return patient.username;
  const fallback = getFirstStringField(patient);
  if (fallback) return fallback;
  const id = getPatientValue(patient);
  return `Patient ${id}`.trim();
};

const getPatientValue = (patient) => {
  if (!patient || typeof patient !== "object") return "";
  return (
    patient.patientId ||
    patient.id ||
    patient._id ||
    patient.patient_id ||
    patient.patientID ||
    patient.idNumber ||
    patient.patientIdNumber ||
    Object.entries(patient).find(([key, value]) => /(patient|doctor)?id$/i.test(key) && value)?.[1] ||
    ""
  );
};

const getDoctorLabel = (doctor) => {
  const fullName = [
    doctor.name,
    doctor.fullName,
    doctor.doctorName,
    doctor.doctor_name,
    doctor.firstName,
    doctor.first_name,
    doctor.fname,
    doctor.lastName,
    doctor.last_name,
    doctor.lname,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  if (fullName) return fullName;
  if (doctor.title) return doctor.title;
  if (doctor.specialization) return `${doctor.specialization}`;
  const fallback = getFirstStringField(doctor);
  if (fallback) return fallback;
  const id = getDoctorValue(doctor);
  return `Doctor ${id}`.trim();
};

const getDoctorValue = (doctor) => {
  if (!doctor || typeof doctor !== "object") return "";
  return (
    doctor.doctorId ||
    doctor.id ||
    doctor._id ||
    doctor.doctor_id ||
    doctor.doctorID ||
    Object.entries(doctor).find(([key, value]) => /(doctor|patient)?id$/i.test(key) && value)?.[1] ||
    ""
  );
};

const normalizeIdValue = (value) => {
  if (value === null || value === undefined) return "";
  const normalized = String(value).trim();
  if (!normalized) return "";
  const numeric = Number(normalized);
  return Number.isNaN(numeric) ? normalized : numeric;
};

const parseDoctorQueryParam = (rawValue) => {
  if (rawValue === null || rawValue === undefined) return "";
  const trimmed = String(rawValue).trim();
  if (!trimmed) return "";
  const match = trimmed.match(/\d+/);
  return match ? match[0] : trimmed;
};

export default function NewAppointment() {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const userPatientId = normalizeIdValue(getPatientValue(user));
  const isPatient = String(user?.role || "").toUpperCase() === "PATIENT";
  const [appointment, setAppointment] = useState({
    doctorId: "",
    patientId: isPatient ? userPatientId : "",
    date: "",
    time: "",
  });
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loadingData, setLoadingData] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const doctor = params.get("doctor");
    if (doctor) {
      setAppointment((prev) => ({ ...prev, doctorId: parseDoctorQueryParam(doctor) }));
    }
  }, [location.search]);

  useEffect(() => {
    let mounted = true;
    const loadData = async () => {
      try {
        const doctorResponse = await getDoctors();
        const doctorsData = Array.isArray(doctorResponse) ? doctorResponse : [];
        let patientsData = [];

        if (!isPatient) {
          const patientResponse = await getPatients();
          patientsData = Array.isArray(patientResponse) ? patientResponse : [];
        }

        if (!mounted) return;

        setDoctors(doctorsData);
        setPatients(patientsData);

        if (doctorsData.length === 0) {
          setFetchError("Unable to load doctor data from the database.");
        } else if (!isPatient && patientsData.length === 0) {
          setFetchError("Unable to load patient data from the database.");
        }
      } catch (err) {
        console.error("Failed to load doctor or patient data", err);
        if (mounted) {
          setDoctors([]);
          setPatients([]);
          const message =
            err?.response?.data?.message || err?.response?.data || err?.message ||
            "Unable to load doctor or patient data from the database.";
          setFetchError(message);
        }
      } finally {
        if (mounted) setLoadingData(false);
      }
    };

    loadData();
    return () => {
      mounted = false;
    };
  }, [isPatient]);

  useEffect(() => {
    if (isPatient && userPatientId) {
      setAppointment((prev) => ({ ...prev, patientId: userPatientId }));
    }
  }, [isPatient, userPatientId]);

  useEffect(() => {
    if (!appointment.doctorId || doctors.length === 0) return;

    const normalizedValue = String(appointment.doctorId).trim();
    const matchingDoctor = doctors.find((doctor) => {
      const doctorIdValue = String(getDoctorValue(doctor)).trim();
      const label = getDoctorLabel(doctor).trim().toLowerCase();
      return doctorIdValue === normalizedValue || label === normalizedValue.toLowerCase();
    });

    if (matchingDoctor) {
      const resolvedId = String(getDoctorValue(matchingDoctor));
      if (resolvedId !== normalizedValue) {
        setAppointment((prev) => ({ ...prev, doctorId: resolvedId }));
      }
    }
  }, [doctors, appointment.doctorId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!appointment.doctorId || !appointment.patientId || !appointment.date || !appointment.time) {
      setError("Please complete all fields before booking the appointment.");
      return;
    }

    setLoading(true);
    try {
      const normalizedDoctorId = normalizeIdValue(appointment.doctorId);
      const normalizedPatientId = normalizeIdValue(appointment.patientId);
      const appointmentDateTime = `${appointment.date}T${appointment.time}`;
      const payload = {
        appointmentDateTime,
        appointmentStatus: "BOOKED",
        doctorid: normalizedDoctorId,
        patientid: normalizedPatientId,
        doctorId: normalizedDoctorId,
        doctor_id: normalizedDoctorId,
        patientId: normalizedPatientId,
        patient_id: normalizedPatientId,
      };

      await bookAppointment(payload);
      setMessage("Appointment booked successfully.");
      setAppointment({ doctorId: "", patientId: "", date: "", time: "" });
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Unable to book appointment. Please try again.";
      setError(message);
      console.error("Appointment booking error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="flex min-h-screen">
        <Sidebar role={user?.role || "DOCTOR"} />
        <div className="flex-1 flex flex-col">
          <Navbar user={user || { name: "Doctor" }} />
          <main className="flex-1 py-10 px-4">
            <div className="mx-auto w-full max-w-4xl rounded-[2rem] bg-white p-8 shadow-2xl">
              <h1 className="text-3xl font-semibold text-slate-900">Book a New Appointment</h1>
              <p className="mt-2 text-slate-500">Create a new appointment quickly and return to the dashboard.</p>

              <div className="mt-8 grid gap-6 rounded-[1.75rem] bg-slate-950 p-6 text-white shadow-inner">
                <div className="rounded-3xl bg-slate-900/90 p-6">
                  <h2 className="text-xl font-semibold">Selected Doctor</h2>
                  <p className="mt-2 text-slate-400">
                    {(() => {
                      const selectedDoctor = doctors.find((doc) => String(getDoctorValue(doc)) === String(appointment.doctorId));
                      return (
                        selectedDoctor?.name ||
                        selectedDoctor?.fullName ||
                        appointment.doctorId ||
                        "Select a doctor from the AI assistant."
                      );
                    })()}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                {fetchError && <div className="rounded-3xl border border-orange-200 bg-orange-50 p-4 text-sm text-orange-700">{fetchError}</div>}
                {error && <div className="rounded-3xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
                {message && <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700">{message}</div>}

                <div className="grid gap-6 sm:grid-cols-2">
                  {isPatient ? (
                    <label className="block">
                      <span className="text-sm font-medium text-slate-700">Patient</span>
                      <input
                        type="text"
                        value={getPatientLabel(user) || "Logged in patient"}
                        readOnly
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-700 outline-none"
                      />
                    </label>
                  ) : (
                    <label className="block">
                      <span className="text-sm font-medium text-slate-700">Patient</span>
                      <select
                        value={appointment.patientId}
                        onChange={(e) => setAppointment({ ...appointment, patientId: e.target.value })}
                        className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                        required
                        disabled={loadingData}
                      >
                        <option value="" disabled>
                          {loadingData ? "Loading patients..." : "Select patient"}
                        </option>
                        {patients.map((patient) => {
                          const id = getPatientValue(patient);
                          const name = getPatientLabel(patient);
                          return (
                            <option key={id || patient?.email || patient?.username || Math.random()} value={String(id)}>
                              {name} {id ? `(${id})` : ""}
                            </option>
                          );
                        })}
                      </select>
                    </label>
                  )}

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Appointment Date</span>
                    <input
                      type="date"
                      value={appointment.date}
                      onChange={(e) => setAppointment({ ...appointment, date: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Time</span>
                    <input
                      type="time"
                      value={appointment.time}
                      onChange={(e) => setAppointment({ ...appointment, time: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">Doctor</span>
                    <select
                      value={appointment.doctorId}
                      onChange={(e) => setAppointment({ ...appointment, doctorId: e.target.value })}
                      className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                      required
                      disabled={loadingData}
                    >
                      <option value="" disabled>
                        {loadingData ? "Loading doctors..." : "Select doctor"}
                      </option>
                      {doctors.map((doctor) => {
                        const id = getDoctorValue(doctor);
                        const name = getDoctorLabel(doctor);
                        return (
                          <option key={id || doctor?.email || doctor?.username || Math.random()} value={String(id)}>
                            {name} {id ? `(${id})` : ""}
                          </option>
                        );
                      })}
                    </select>
                  </label>
                </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
            >
              {loading ? "Booking..." : "Book Appointment"}
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="inline-flex w-full items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 sm:w-auto"
            >
              Back to Dashboard
            </button>
          </div>
        </form>
      </div>
    </main>
        </div>
      </div>
    </div>
  );
}


export const getPatientById = async (id) => {
  const response = await api.get(`/patients/${id}`);
  return response.data;
};

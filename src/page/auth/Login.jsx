import { useContext, useState } from "react";
import { FaEnvelope, FaLock, FaRocket, FaUser, FaUserMd, FaPhone, FaVenusMars, FaBirthdayCake, FaBriefcaseMedical } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { addPatient, getPatients } from "../../services/patientService";
import { findDoctorByLogin, addDoctor } from "../../services/doctorService";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login, loginPatient, loginDoctor } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState("DOCTOR");
  const [doctorName, setDoctorName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [patientMode, setPatientMode] = useState("LOGIN");
  const [patientLogin, setPatientLogin] = useState({ email: "", phoneNumber: "" });
  const [patientForm, setPatientForm] = useState({ patientName: "", age: "", gender: "", email: "", phoneNumber: "" });
  const [patientError, setPatientError] = useState("");
  const [patientMessage, setPatientMessage] = useState("");
  const [patientLoading, setPatientLoading] = useState(false);

  const [doctorNotFound, setDoctorNotFound] = useState(false);
  const [doctorRegisterForm, setDoctorRegisterForm] = useState({
    doctorName: "",
    specialization: "",
    availableDays: "",
    departmentId: "",
  });
  const [doctorError, setDoctorError] = useState("");
  const [doctorSuccess, setDoctorSuccess] = useState("");
  const [doctorLoading, setDoctorLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setDoctorError("");
    setDoctorSuccess("");
    setDoctorNotFound(false);
    setLoading(true);

    if (!doctorName.trim()) {
      setError("Please enter your doctor name.");
      setLoading(false);
      return;
    }

    try {
      const existingDoctor = await findDoctorByLogin(doctorName.trim());
      if (!existingDoctor) {
        setDoctorNotFound(true);
        setDoctorRegisterForm((prev) => ({
          ...prev,
          doctorName: doctorName.trim(),
        }));
        setLoading(false);
        return;
      }

      await loginDoctor(existingDoctor);
      navigate("/dashboard");
    } catch (error) {
      const errorMessage =
        error?.message ||
        error?.detail ||
        error?.error ||
        (typeof error === "string" ? error : "Login failed. Please try again.");
      setError(errorMessage);
      console.error("Doctor login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePatientLogin = async (e) => {
    e.preventDefault();
    setPatientError("");
    setPatientMessage("");
    setPatientLoading(true);

    if (!patientLogin.email || !patientLogin.phoneNumber) {
      setPatientError("Please enter your patient email and phone number.");
      setPatientLoading(false);
      return;
    }

    try {
      const patients = await getPatients();
      const normalizedEmail = patientLogin.email.trim().toLowerCase();
      const normalizedPhone = patientLogin.phoneNumber.trim();
      const existing = patients.find((patient) => {
        const emailMatch = String(patient.email || "").trim().toLowerCase() === normalizedEmail;
        const phoneMatch = String(patient.phoneNumber || patient.phone_number || "").trim() === normalizedPhone;
        return emailMatch && phoneMatch;
      });

      if (existing) {
        await loginPatient(existing);
        navigate("/patient/appointments");
        return;
      }

      setPatientMessage("No patient record found. Please register below to continue.");
      setPatientMode("REGISTER");
      setPatientForm((prev) => ({
        ...prev,
        email: patientLogin.email,
        phoneNumber: patientLogin.phoneNumber,
      }));
    } catch (error) {
      const errorMessage =
        error?.message ||
        error?.detail ||
        error?.error ||
        (typeof error === "string" ? error : "Unable to verify patient credentials.");
      setPatientError(errorMessage);
      console.error("Patient login failed:", error);
    } finally {
      setPatientLoading(false);
    }
  };

  const handlePatientRegister = async (e) => {
    e.preventDefault();
    setPatientError("");
    setPatientMessage("");
    setPatientLoading(true);

    const { patientName, age, gender, email, phoneNumber } = patientForm;
    if (!patientName || !age || !gender || !email || !phoneNumber) {
      setPatientError("Please complete all patient registration fields.");
      setPatientLoading(false);
      return;
    }

    if (Number(age) <= 0 || Number.isNaN(Number(age))) {
      setPatientError("Please enter a valid age for registration.");
      setPatientLoading(false);
      return;
    }

    try {
      const payload = {
        patientName: patientName.trim(),
        patient_name: patientName.trim(),
        age: Number(age),
        gender: gender.trim(),
        email: email.trim(),
        phoneNumber: phoneNumber.trim(),
        phone_number: phoneNumber.trim(),
      };

      const createdPatient = await addPatient(payload);
      await loginPatient(createdPatient);
      navigate("/patient/appointments");
    } catch (error) {
      const errorMessage =
        error?.message ||
        error?.detail ||
        error?.error ||
        (typeof error === "string" ? error : "Unable to create patient account.");
      setPatientError(errorMessage);
      console.error("Patient registration failed:", error);
    } finally {
      setPatientLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-8">
      <div className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-10 shadow-2xl ring-1 ring-white/10">
          <div className="mb-8 flex items-center gap-3 text-cyan-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
              <FaRocket className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Hospital Portal</p>
              <h1 className="text-3xl font-semibold text-white mt-2">Secure doctor access</h1>
            </div>
          </div>

          <p className="max-w-lg text-slate-300 leading-7">
            Welcome back! Access your patient records, appointments, and analytics from one modern dashboard.
            Stay focused with a clean interface built for rapid care management.
          </p>

          <div className="mt-10 grid gap-4">
            <div className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Quick overview</p>
              <p className="mt-3 text-2xl font-semibold text-white">Fast login, secure access</p>
              <p className="mt-2 text-slate-400">Your data is protected and available instantly after login.</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-900/70 p-5 ring-1 ring-white/10">
                <p className="text-sm text-slate-400">Appointments this week</p>
                <p className="mt-3 text-3xl font-semibold text-white">24</p>
              </div>
              <div className="rounded-3xl bg-slate-900/70 p-5 ring-1 ring-white/10">
                <p className="text-sm text-slate-400">Active patients</p>
                <p className="mt-3 text-3xl font-semibold text-white">68</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-2xl ring-1 ring-slate-900/10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Welcome back</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-900">Sign in to continue</h2>
              <p className="mt-2 text-slate-500">Choose Doctor or Patient access and sign in using the appropriate account.</p>
            </div>
            <div className="inline-flex rounded-full bg-slate-100 p-1 shadow-sm">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("DOCTOR");
                  setPatientError("");
                  setPatientMessage("");
                  setPatientMode("LOGIN");
                  setDoctorNotFound(false);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeTab === "DOCTOR" ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-700"}`}
              >
                Doctor Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("PATIENT");
                  setDoctorNotFound(false);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeTab === "PATIENT" ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-700"}`}
              >
                Patient Login
              </button>
            </div>
          </div>
          <div className="mt-4 text-sm text-slate-500">
            Need admin access?{' '}
            <button
              type="button"
              onClick={() => navigate('/admin/login')}
              className="font-semibold text-cyan-600 hover:text-cyan-500"
            >
              Admin Login
            </button>
          </div>

          {activeTab === "DOCTOR" ? (
            <>
              <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-slate-50/80 p-4 shadow-sm sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-slate-950 text-white shadow">
                  <FaUserMd className="h-10 w-10" />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Doctor profile</p>
                  <p className="mt-2 text-xl font-semibold text-slate-900">Doctor login</p>
                  <p className="mt-1 text-sm text-slate-500">Use your doctor credentials to sign in securely.</p>
                </div>
              </div>
              <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                  <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                    <FaUserMd className="h-4 w-4 text-cyan-500" /> Doctor name
                  </span>
                  <input
                    id="doctorName"
                    type="text"
                    placeholder="Dr. Jane Doe"
                    value={doctorName}
                    onChange={(e) => setDoctorName(e.target.value)}
                    disabled={loading}
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              {doctorNotFound && (
                <div className="mt-8 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-900 text-white shadow">
                      <FaBriefcaseMedical className="h-7 w-7" />
                    </div>
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Doctor registration</p>
                      <h3 className="text-2xl font-semibold text-slate-900">Doctor not found</h3>
                      <p className="mt-1 text-sm text-slate-500">Please register your doctor profile to continue.</p>
                    </div>
                  </div>

                  {doctorError && (
                    <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 mb-4">
                      {doctorError}
                    </div>
                  )}
                  {doctorSuccess && (
                    <div className="rounded-3xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 mb-4">
                      {doctorSuccess}
                    </div>
                  )}

                  <form className="space-y-6" onSubmit={async (e) => {
                    e.preventDefault();
                    setDoctorError("");
                    setDoctorSuccess("");
                    setDoctorLoading(true);

                    const { doctorName, specialization, availableDays, departmentId } = doctorRegisterForm;
                    if (!doctorName || !specialization || !availableDays || !departmentId) {
                      setDoctorError("Please complete all required registration fields.");
                      setDoctorLoading(false);
                      return;
                    }

                    try {
                      await addDoctor({
                        doctorName: doctorName.trim(),
                        doctor_name: doctorName.trim(),
                        specialization: specialization.trim(),
                        availableDays: availableDays.trim(),
                        available_days: availableDays.trim(),
                        departmentId: departmentId.trim(),
                        department_id: departmentId.trim(),
                      });
                      setDoctorSuccess("Doctor registered successfully. You can now login.");
                      setDoctorError("");
                      setDoctorNotFound(false);
                    } catch (apiError) {
                      const errorMessage =
                        apiError?.message ||
                        apiError?.detail ||
                        apiError?.error ||
                        (typeof apiError === "string" ? apiError : "Unable to register doctor. Please try again.");
                      setDoctorError(errorMessage);
                      console.error("Doctor registration failed:", apiError);
                    } finally {
                      setDoctorLoading(false);
                    }
                  }}>
                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">Doctor Name</span>
                      <input
                        value={doctorRegisterForm.doctorName}
                        onChange={(e) => setDoctorRegisterForm({ ...doctorRegisterForm, doctorName: e.target.value })}
                        type="text"
                        placeholder="Dr. Jane Doe"
                        className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                        required
                      />
                    </label>

                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">Specialization</span>
                      <input
                        value={doctorRegisterForm.specialization}
                        onChange={(e) => setDoctorRegisterForm({ ...doctorRegisterForm, specialization: e.target.value })}
                        type="text"
                        placeholder="Cardiology"
                        className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                        required
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">Available days</span>
                        <input
                          value={doctorRegisterForm.availableDays}
                          onChange={(e) => setDoctorRegisterForm({ ...doctorRegisterForm, availableDays: e.target.value })}
                          type="text"
                          placeholder="Mon, Wed, Fri"
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                          required
                        />
                      </label>
                      <label className="block">
                        <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">Department ID</span>
                        <input
                          value={doctorRegisterForm.departmentId}
                          onChange={(e) => setDoctorRegisterForm({ ...doctorRegisterForm, departmentId: e.target.value })}
                          type="text"
                          placeholder="DEP-01"
                          className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                          required
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={doctorLoading}
                      className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      {doctorLoading ? "Registering doctor..." : "Register Doctor"}
                    </button>

                    <div className="text-center text-sm text-slate-500">
                      Already have a doctor account?{' '}
                      <button
                        type="button"
                        onClick={() => setDoctorNotFound(false)}
                        className="font-semibold text-cyan-600 hover:text-cyan-700"
                      >
                        Back to Doctor Login
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-500">Patient Access</p>
                  <h2 className="mt-3 text-3xl font-semibold text-slate-900">Patient login or registration</h2>
                  <p className="mt-2 text-slate-500">Use your patient credentials, or register a new account if you are not found.</p>
                </div>
                <div className="inline-flex rounded-full bg-slate-100 p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setPatientMode("LOGIN")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${patientMode === "LOGIN" ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-700"}`}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => setPatientMode("REGISTER")}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${patientMode === "REGISTER" ? "bg-white text-slate-900 shadow" : "text-slate-500 hover:text-slate-700"}`}
                  >
                    Register
                  </button>
                </div>
              </div>

              {patientError && (
                <div className="rounded-3xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {patientError}
                </div>
              )}
              {patientMessage && (
                <div className="rounded-3xl border border-cyan-200 bg-cyan-50 px-4 py-3 text-sm text-cyan-700">
                  {patientMessage}
                </div>
              )}

              {patientMode === "LOGIN" ? (
                <form className="space-y-6" onSubmit={handlePatientLogin}>
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <FaEnvelope className="h-4 w-4 text-cyan-500" /> Email address
                    </span>
                    <input
                      id="patientEmail"
                      type="email"
                      placeholder="patient@example.com"
                      value={patientLogin.email}
                      onChange={(e) => setPatientLogin({ ...patientLogin, email: e.target.value })}
                      disabled={patientLoading}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <FaPhone className="h-4 w-4 text-cyan-500" /> Phone number
                    </span>
                    <input
                      id="patientPhone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={patientLogin.phoneNumber}
                      onChange={(e) => setPatientLogin({ ...patientLogin, phoneNumber: e.target.value })}
                      disabled={patientLoading}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={patientLoading}
                    className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {patientLoading ? "Checking patient..." : "Patient Login"}
                  </button>

                  <div className="text-center text-sm text-slate-500">
                    Don’t have a patient account?{' '}
                    <button
                      type="button"
                      onClick={() => setPatientMode("REGISTER")}
                      className="font-semibold text-cyan-600 hover:text-cyan-700"
                    >
                      Register now
                    </button>
                  </div>
                </form>
              ) : (
                <form className="space-y-6" onSubmit={handlePatientRegister}>
                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <FaUser className="h-4 w-4 text-cyan-500" /> Full name
                    </span>
                    <input
                      id="patientName"
                      type="text"
                      placeholder="Patient name"
                      value={patientForm.patientName}
                      onChange={(e) => setPatientForm({ ...patientForm, patientName: e.target.value })}
                      disabled={patientLoading}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <FaBirthdayCake className="h-4 w-4 text-cyan-500" /> Age
                      </span>
                      <input
                        id="patientAge"
                        type="number"
                        min="0"
                        placeholder="Age"
                        value={patientForm.age}
                        onChange={(e) => setPatientForm({ ...patientForm, age: e.target.value })}
                        disabled={patientLoading}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                        required
                      />
                    </label>
                    <label className="block">
                      <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                        <FaVenusMars className="h-4 w-4 text-cyan-500" /> Gender
                      </span>
                      <select
                        id="patientGender"
                        value={patientForm.gender}
                        onChange={(e) => setPatientForm({ ...patientForm, gender: e.target.value })}
                        disabled={patientLoading}
                        className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                        required
                      >
                        <option value="">Select gender</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <FaEnvelope className="h-4 w-4 text-cyan-500" /> Email address
                    </span>
                    <input
                      id="patientRegisterEmail"
                      type="email"
                      placeholder="patient@example.com"
                      value={patientForm.email}
                      onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                      disabled={patientLoading}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
                      <FaPhone className="h-4 w-4 text-cyan-500" /> Phone number
                    </span>
                    <input
                      id="patientRegisterPhone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={patientForm.phoneNumber}
                      onChange={(e) => setPatientForm({ ...patientForm, phoneNumber: e.target.value })}
                      disabled={patientLoading}
                      className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-4 focus:ring-cyan-100"
                      required
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={patientLoading}
                    className="inline-flex w-full items-center justify-center rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/10 transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {patientLoading ? "Registering patient..." : "Register Patient"}
                  </button>

                  <div className="text-center text-sm text-slate-500">
                    Already have a patient account?{' '}
                    <button
                      type="button"
                      onClick={() => setPatientMode("LOGIN")}
                      className="font-semibold text-cyan-600 hover:text-cyan-700"
                    >
                      Login here
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {activeTab === "DOCTOR" && (
            <div className="mt-6 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>Don't have access?</p>
              <button className="rounded-full bg-slate-100 px-4 py-2 text-slate-700 hover:bg-slate-200">
                Contact admin
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;

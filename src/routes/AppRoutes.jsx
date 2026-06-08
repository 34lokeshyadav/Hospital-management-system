import { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../page/auth/Login";
import DoctorDashboard from "../page/doctor/DoctorDashboard";
import PatientDashboard from "../page/patient/PatientDashboard";
import NewAppointment from "../page/doctor/NewAppointment";
import PatientList from "../page/doctor/PatientList";
import DoctorRegister from "../page/doctor/DoctorRegister";
import Profile from "../page/auth/Profile";
import Settings from "../page/auth/Settings";
import PatientAppointments from "../page/patient/PatientAppointments";
import MedicalRecords from "../page/patient/MedicalRecords";
import Schedule from "../page/doctor/Schedule";
import AdminLogin from "../page/admin/AdminLogin";
import AdminRegister from "../page/admin/AdminRegister";
import AdminDashboard from "../page/admin/AdminDashboard";
import AdminDoctors from "../page/admin/AdminDoctors";
import AdminPatients from "../page/admin/AdminPatients";
import AdminAppointments from "../page/admin/AdminAppointments";
import AdminProfile from "../page/admin/AdminProfile";
import PrivateRoute from "../components/PrivateRoute";
import { SidebarProvider } from "../components/Layout/SidebarContext";
import { AuthContext } from "../context/AuthContext";

const DashboardRouter = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "DOCTOR") {
    return <DoctorDashboard />;
  }

  if (user.role === "PATIENT") {
    return <PatientDashboard />;
  }

  if (user.role === "ADMIN") {
    return <AdminDashboard />;
  }

  return <Navigate to="/login" replace />;
};

const AppRoutes = () => {
  return (
    <SidebarProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardRouter />
            </PrivateRoute>
          }
        />
        <Route
          path="/appointment"
          element={
            <PrivateRoute>
              <NewAppointment />
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/patients"
          element={
            <PrivateRoute>
              <PatientList />
            </PrivateRoute>
          }
        />
        <Route
          path="/doctor/schedule"
          element={
            <PrivateRoute>
              <Schedule />
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <PrivateRoute>
              <PatientAppointments />
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/records"
          element={
            <PrivateRoute>
              <MedicalRecords />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route
          path="/admin/doctors"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminDoctors />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/patients"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminPatients />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/appointments"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminAppointments />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/profile"
          element={
            <PrivateRoute allowedRoles={["ADMIN"]}>
              <AdminProfile />
            </PrivateRoute>
          }
        />
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </SidebarProvider>
  );
};

export default AppRoutes;

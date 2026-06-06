import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../page/auth/Login";
import Dashboard from "../page/doctor/DoctorDashboard";
import NewAppointment from "../page/doctor/NewAppointment";
import PatientList from "../page/doctor/PatientList";
import DoctorRegister from "../page/doctor/DoctorRegister";
import Profile from "../page/auth/Profile";
import Settings from "../page/auth/Settings";
import PatientAppointments from "../page/patient/PatientAppointments";
import MedicalRecords from "../page/patient/MedicalRecords";
import Schedule from "../page/doctor/Schedule";
import PrivateRoute from "../components/PrivateRoute";
import { SidebarProvider } from "../components/Layout/SidebarContext";

const AppRoutes = () => {
  return (
    <SidebarProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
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
        <Route path="/doctor/register" element={<DoctorRegister />} />
        {/* default route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </SidebarProvider>
  );
};

export default AppRoutes;

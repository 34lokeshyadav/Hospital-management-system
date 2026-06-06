import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaCog, FaTimes } from "react-icons/fa";
import { SidebarContext } from "../Layout/SidebarContext";

export default function Sidebar({ role }) {
  const { sidebarOpen, closeSidebar } = useContext(SidebarContext);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-950/50 transition-opacity duration-300 md:hidden ${sidebarOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
          }`}
        onClick={closeSidebar}
        aria-hidden={!sidebarOpen}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform overflow-y-auto bg-gray-900 text-white transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:h-screen md:flex md:flex-col ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-4 md:block">
          <h2 className="text-2xl font-bold">Hospital System</h2>
          <button
            type="button"
            onClick={closeSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-200 transition hover:bg-slate-700 md:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 px-4 py-4 md:px-0">
          {role === "PATIENT" && (
            <>
              <Link to="/patient/appointments" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Appointments</Link>
              <Link to="/patient/records" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Medical Records</Link>
            </>
          )}
          {role === "DOCTOR" && (
            <>
              <Link to="/doctor/patients" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Patients</Link>
              <Link to="/doctor/schedule" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Schedule</Link>
            </>
          )}
          {role === "ADMIN" && (
            <>
              <Link to="/admin/users" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Manage Users</Link>
              <Link to="/admin/reports" onClick={closeSidebar} className="block p-2 hover:bg-gray-700">Reports</Link>
            </>
          )}
        </nav>
        <div className="p-4 border-t border-gray-700">
          <Link to="/settings" onClick={closeSidebar} className="flex items-center gap-2 p-2 hover:bg-gray-700 rounded transition">
            <FaCog /> Settings
          </Link>
        </div>
      </aside>
    </>
  );
}

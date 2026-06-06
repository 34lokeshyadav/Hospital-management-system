import { useState, useRef, useEffect, useContext } from "react";
import { FaBell, FaUserCircle, FaBars } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { SidebarContext } from "../Layout/SidebarContext";
import { useNavigate } from "react-router-dom";

export default function Navbar({ user }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const getDisplayName = (user) => {
    return (
      user?.name ||
      user?.patientName ||
      user?.patient_name ||
      user?.fullName ||
      user?.firstName ||
      user?.first_name ||
      user?.username ||
      ""
    );
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goProfile = () => {
    navigate("/profile");
  };

  const { toggleSidebar } = useContext(SidebarContext);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 bg-white shadow px-4 py-3 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-800 shadow-sm transition hover:bg-slate-200 md:hidden"
          aria-label="Open sidebar"
        >
          <FaBars className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-bold md:text-xl text-slate-900">Hospital Management System</h1>
      </div>
      <div className="flex items-center space-x-4">
        <FaBell className="text-gray-600 cursor-pointer" />
        <div className="relative" ref={menuRef}>
          <button onClick={() => setOpen((s) => !s)} className="flex items-center space-x-2">
            <FaUserCircle className="text-gray-600 text-2xl" />
            <span className="text-slate-900 font-semibold">{getDisplayName(user)}</span>
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-lg ring-1 ring-black/5">
              <button onClick={goProfile} className="w-full text-left px-4 py-2 hover:bg-slate-100 flex items-center gap-2">
                <FaUserCircle className="text-lg" /> Profile
              </button>
              <button onClick={handleLogout} className="w-full text-left px-4 py-2 hover:bg-slate-100">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

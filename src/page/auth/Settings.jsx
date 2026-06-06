import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoon, FaSun, FaArrowLeft } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";
import { AuthContext } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";

export default function Settings() {
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  return (
    <div className={isDark ? "min-h-screen bg-slate-900 text-white" : "min-h-screen bg-slate-100 text-slate-900"}>
      <div className="flex min-h-screen">
        <Sidebar role={user?.role || "DOCTOR"} />
        <div className="flex-1 flex flex-col">
          <Navbar user={user || { name: "User" }} />
          <main className="flex-1 py-10 px-4">
            <div className={`mx-auto w-full max-w-2xl rounded-[2rem] p-8 shadow-2xl ${isDark ? "bg-slate-800" : "bg-white"}`}>
              <h1 className="text-3xl font-semibold">Settings</h1>
              <p className={`mt-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>Manage your preferences and app settings.</p>

              <div className="mt-8 space-y-6">
                {/* Theme Toggle */}
                <div className={`rounded-2xl border p-6 ${isDark ? "border-slate-700 bg-slate-700/50" : "border-slate-200 bg-slate-50"}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {isDark ? (
                        <FaMoon className="h-6 w-6 text-yellow-400" />
                      ) : (
                        <FaSun className="h-6 w-6 text-orange-400" />
                      )}
                      <div>
                        <h3 className="text-lg font-semibold">Theme</h3>
                        <p className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                          {isDark ? "Dark Mode" : "Light Mode"}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`relative inline-flex h-8 w-14 items-center rounded-full transition ${
                        isDark ? "bg-cyan-500" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-6 w-6 transform rounded-full bg-white transition ${
                          isDark ? "translate-x-7" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Theme Description */}
                <div className={`rounded-2xl border p-6 ${isDark ? "border-slate-700 bg-slate-700/50" : "border-slate-200 bg-slate-50"}`}>
                  <h3 className="text-lg font-semibold">Display Options</h3>
                  <ul className={`mt-4 space-y-2 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                    <li>✓ Toggle between light and dark theme</li>
                    <li>✓ Your preference is saved automatically</li>
                    <li>✓ Applies across all pages</li>
                  </ul>
                </div>
              </div>

              {/* Back Button */}
              <div className="mt-8 flex gap-4">
                <button
                  onClick={() => navigate("/dashboard")}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition ${
                    isDark
                      ? "bg-cyan-600 text-white hover:bg-cyan-700"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  <FaArrowLeft /> Back to Dashboard
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

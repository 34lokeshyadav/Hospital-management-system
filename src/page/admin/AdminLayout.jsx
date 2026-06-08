import { useContext } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import { AuthContext } from "../../context/AuthContext";

export default function AdminLayout({ children }) {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex">
        <Sidebar role="ADMIN" />
        <div className="flex-1 min-h-screen">
          <Navbar user={user} />
          <main className="p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}

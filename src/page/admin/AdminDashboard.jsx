import Navbar from "../../components/Navbar/Navbar";
import Sidebar from "../../components/Sidebar/Sidebar";
import Card from "../../components/Cards/Card";
// import Table from "../../components/Tables/Table";
import Table from "../../components/Tables/Tables";
import Chart from "../../components/Charts/Chart";
import AIChat from "../../components/AIChat/AIChat";
import { FaUsers, FaCog, FaUserMd } from "react-icons/fa";

export default function AdminDashboard() {
  const cards = [
    { title: "Total Users", value: 120, icon: <FaUsers /> },
    { title: "Doctors", value: 25, icon: <FaUserMd /> },
    { title: "System Settings", value: "Active", icon: <FaCog /> },
  ];

  const tableColumns = ["User", "Role", "Status"];
  const tableData = [
    { User: "Alice", Role: "Patient", Status: "Active" },
    { User: "Bob", Role: "Doctor", Status: "Inactive" },
    { User: "Charlie", Role: "Admin", Status: "Active" },
  ];

  const chartData = [
    { name: "Jan", value: 30 },
    { name: "Feb", value: 45 },
    { name: "Mar", value: 50 },
    { name: "Apr", value: 60 },
  ];

  return (
    <div className="flex h-screen">
      <Sidebar role="ADMIN" />
      <div className="flex-1 flex flex-col">
        <Navbar user={{ name: "Admin User" }} />

        {/* Summary Cards */}
        <div className="p-6 grid grid-cols-3 gap-4">
          {cards.map((c, i) => (
            <Card key={i} title={c.title} value={c.value} icon={c.icon} />
          ))}
        </div>

        {/* Table + Chart */}
        <div className="p-6 grid grid-cols-2 gap-6">
          <Table columns={tableColumns} data={tableData} />
          <Chart data={chartData} />
        </div>

        {/* AI Assistant */}
        <div className="p-6">
          <AIChat />
        </div>
      </div>
    </div>
  );
}

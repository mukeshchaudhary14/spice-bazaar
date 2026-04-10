import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="grid grid-cols-4 gap-4 p-4">
          <StatsCard title="Products" value="50" />
          <StatsCard title="Orders" value="120" />
          <StatsCard title="Revenue" value="₹50000" />
          <StatsCard title="Users" value="30" />
        </div>
      </div>
    </div>
  );
}
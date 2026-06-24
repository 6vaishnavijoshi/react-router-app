import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="cards">
        <DashboardCard
          title="Users"
          value="120"
        />

        <DashboardCard
          title="Orders"
          value="55"
        />

        <DashboardCard
          title="Revenue"
          value="₹5000"
        />
      </div>
    </div>
  );
}

export default Dashboard;
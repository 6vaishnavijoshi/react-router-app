import DashboardCard from "../components/DashboardCard";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>

      <div className="cards">
        <DashboardCard
         icon="👥"
         title="Users"
         value="120"
         color="#2563eb"
        />

        <DashboardCard
        icon="📦"
        title="Orders"
        value="55"
        color="#16a34a"
       />

        <DashboardCard
         icon="💰"
         title="Revenue"
         value="₹5000"
         color="#f59e0b"
       />
      </div>
    </div>
  );
}

export default Dashboard;
function DashboardCard(props) {
  return (
    <div
      className="card"
      style={{
        background: props.color,
      }}
    >
      <h1>{props.icon}</h1>

      <h2>{props.title}</h2>

      <h3>{props.value}</h3>
    </div>
  );
}

export default DashboardCard;
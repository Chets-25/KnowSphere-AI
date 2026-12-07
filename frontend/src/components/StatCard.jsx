function StatCard(props) {
  return (
    <div className="stat-card">
      <h3>{props.count}</h3>
      <p>{props.title}</p>
    </div>
  );
}

export default StatCard;

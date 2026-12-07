import StatCard from "../components/StatCard";

function Dashboard(props) {
  return (
    <div className="main-content">
      <h1>KnowSphere AI</h1>
      <p>Your Intelligent Document Research Assistant</p>

      <div className="dashboard">
        <h2>Welcome to KnowSphere AI</h2>

        {props.loading ? (
          <p>Loading...</p>
        ) : props.error ? (
          <p>{props.error}</p>
        ) : (
          <p>{props.message}</p>
        )}

        <div className="stats">
          <StatCard count="0" title="Total Documents" />

          <StatCard count="0" title="Research Chats" />

          <StatCard count="0" title="Documents Processed" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

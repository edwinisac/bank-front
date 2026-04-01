import "./agentCard.css";

export default function AgentCard({ agent }) {
  return (
    <div className="agent-card">
      <div className="agent-header">
        <div className="agent-card-avatar">
          {agent.image ? (
            <img
              src={agent.image}
              alt={agent.name}
              className="agent-card-img"
              onError={(e) => {
                e.target.style = "none";
              }}
            />
          ) : (
            agent.name.charAt(0)
          )}
        </div>
        <div>
          <h3 className="agent-name">{agent.name}</h3>
          <p className="agent-id">{agent.employeeId}</p>
        </div>
      </div>

      <div className="agent-body">
        <p>
          <strong>Area:</strong> {agent.area}
        </p>
        <p>
          <strong>Phone:</strong> {agent.phone}
        </p>
        <p>
          <strong>Status:</strong>
          <span className={`status ${agent.status.toLowerCase()}`}>
            {agent.status}
          </span>
        </p>
      </div>

      <div className="agent-stats">
        <div>
          <p>Total</p>
          <h4>₹{agent.totalCollection}</h4>
        </div>
        <div>
          <p>This Month</p>
          <h4>₹{agent.currentMonthCollection}</h4>
        </div>
        <div>
          <p>Success</p>
          <h4>{agent.successRate}%</h4>
        </div>
      </div>
    </div>
  );
}

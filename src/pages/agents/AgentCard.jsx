import "./agentCard.css";

export default function AgentCard({ agent, onEdit }) {
  return (
    <div className="agent-card">
      <div className="agent-card-topbar">
        <span className={`agent-status-badge ${agent.status.toLowerCase()}`}>
          {agent.status}
        </span>
        <span className="agent-employee-code">{agent.employeeId}</span>
      </div>

      <div className="agent-header">
        <div className="agent-card-avatar">
          {agent.image ? (
            <img
              src={agent.image}
              alt={agent.name}
              className="agent-card-img"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.parentElement.textContent = agent.name.charAt(0);
              }}
            />
          ) : (
            agent.name.charAt(0)
          )}
        </div>

        <div className="agent-header-text">
          <h3 className="agent-name">{agent.name}</h3>
          <p className="agent-role">Recovery Agent</p>
          <p className="agent-id">{agent.email}</p>
        </div>
      </div>

      <div className="agent-body">
        <div className="agent-info-row">
          <span>Area</span>
          <strong>{agent.area}</strong>
        </div>

        <div className="agent-info-row">
          <span>Phone</span>
          <strong>{agent.phone}</strong>
        </div>

        <div className="agent-info-row">
          <span>Assigned Loans</span>
          <strong>{agent.assignedLoans}</strong>
        </div>

        <div className="agent-info-row">
          <span>Pending Cases</span>
          <strong>{agent.pendingCases}</strong>
        </div>
      </div>

      <div className="agent-stats">
        <div className="stat-item">
          <p>Total</p>
          <h4>₹{agent.totalCollection.toLocaleString()}</h4>
        </div>

        <div className="stat-item">
          <p>This Month</p>
          <h4>₹{agent.currentMonthCollection.toLocaleString()}</h4>
        </div>

        <div className="stat-item">
          <p>Success</p>
          <h4>{agent.successRate}%</h4>
        </div>
      </div>

      <div className="agent-card-actions">
        <button className="edit-agent-btn" onClick={() => onEdit(agent)}>
          Edit Agent
        </button>
      </div>
    </div>
  );
}
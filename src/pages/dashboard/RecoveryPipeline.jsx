import "./recoveryPipeline.css";

export default function RecoveryPipeline() {
  const stages = [
    { title: "New Overdue", count: 120, active: true },
    { title: "Assigned to", count: 78 },
    { title: "Contacted", count: 56 },
    { title: "Negotiation", count: 56 },
    { title: "Recovered/Closed", count: 45, last: true },
  ];

  return (
    <div className="recovery-pipeline">
      <h2 className="pipeline-title">Recovery Pipeline</h2>
      <p className="pipeline-subtitle">Tracking progress of overdue loan cases</p>

      <div className="pipeline-wrapper">
        <div className="pipeline-steps">
          {stages.map((stage, index) => (
            <div
              key={index}
              className={`pipeline-step ${stage.active ? "active" : ""} ${stage.last ? "last" : ""}`}
            >
              <span className="step-title">{stage.title}</span>
              <span className="step-count">{stage.count}</span>
            </div>
          ))}
        </div>

        <div className="pipeline-counts">
          {stages.map((stage, index) => (
            <div key={index} className="pipeline-count-box">
              <h3>{stage.count}</h3>
              <p>Loans</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
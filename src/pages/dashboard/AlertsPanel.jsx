import "./alertsPanel.css";
import { HiDotsHorizontal } from "react-icons/hi";

export default function AlertsPanel() {
  const alerts = [
    {
      id: 1,
      type: "danger",
      title: "5 loans unassigned",
      subtitle: "",
      icon: "↗",
    },
    {
      id: 2,
      type: "warning",
      title: "2 agent followups overdue",
      subtitle: "Loan 0o Loans",
      icon: "↗",
    },
    {
      id: 3,
      type: "success",
      title: "1 high-value loan pending action",
      subtitle: "",
      icon: "↗",
    },
  ];

  return (
    <div className="alerts-card">
      <div className="alerts-header">
        <h2 className="alerts-title">Alerts</h2>
        {/* <button className="alerts-menu" aria-label="More options">
          <HiDotsHorizontal />
        </button> */}
      </div>

      <div className="alerts-list">
        {alerts.map((alert) => (
          <div className="alert-item" key={alert.id}>
            <div className={`alert-icon ${alert.type}`}>{alert.icon}</div>

            <div className="alert-content">
              <p className="alert-title">{alert.title}</p>
              {alert.subtitle && <p className="alert-subtitle">{alert.subtitle}</p>}
            </div>
          </div>
        ))}
      </div>

      <button className="assign-now-btn">Assign Now</button>
    </div>
  );
}
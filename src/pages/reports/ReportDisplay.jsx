import AgentsPerformanceChart from "./AgentsPerformanceChart";
import OverdueCollectionPie from "./OverdueCollectionPie";
import TransactionsTable from "./TransactionsTable";
import "./reportDisplay.css";

export default function ReportDisplay() {
  return (
    <div className="reports-page">
      <div className="reports-topbar">
        <div className="reports-heading">
          <p className="reports-badge">Example Bank</p>
          <h1 className="reports-title">Reports & Analytics</h1>
          <p className="reports-subtitle">
            Track performance, overdue collection distribution, and recent
            transaction activity from one reporting dashboard.
          </p>
        </div>

        <div className="reports-summary-grid">
          <div className="summary-card">
            <span>Total Collection</span>
            <h3>₹37.8L</h3>
          </div>

          <div className="summary-card">
            <span>Recovery Rate</span>
            <h3>92%</h3>
          </div>

          <div className="summary-card">
            <span>Transactions</span>
            <h3>1,248</h3>
          </div>
        </div>
      </div>

      <div className="reports-main-grid">
        <section className="reports-panel">
          <AgentsPerformanceChart />
        </section>

        <section className="reports-panel">
          <OverdueCollectionPie />
        </section>

        <section className="reports-panel reports-panel-full">
          <TransactionsTable />
        </section>
      </div>
    </div>
  );
}
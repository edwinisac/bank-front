import "./dashboard.css";
import Navbar from "../../components/Navbar";
import Intro from "./Intro";
import RecoveryPipeline from "./RecoveryPipeline";
import OverdueLoans from "./OverdueLoanDashboard";
import AlertsPanel from "./AlertsPanel";
import AssignLoanDashboard from "./AssignLoanDashboard";

export default function DashBoard() {
  return (
    <div className="dashboard-container">
      <Navbar />
      <Intro />

      <div className="dashboard-layout">
        <div className="dashboard-main">
          <div className="card pipeline-section"><RecoveryPipeline/></div>
          <div className="card loans-section"><OverdueLoans/></div>
        </div>

        <div className="dashboard-side">
          <div className="card alerts-section"><AlertsPanel/></div>
          <div className="card assign-section"><AssignLoanDashboard/></div>
        </div>
      </div>
    </div>
  );
}

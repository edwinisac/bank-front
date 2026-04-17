import { useState } from "react";
import "./dashboard.css";
import Intro from "./Intro";
import RecoveryPipeline from "./RecoveryPipeline";
import OverdueLoans from "./OverdueLoans";
import AlertsPanel from "./AlertsPanel";
import AssignLoanDashboard from "./AssignLoanDashboard";
import LoanModal from "../../components/LoanModal";
import Form from "../../components/Form";
import LoanDetailsModal from "../../components/LoanDetailsModal";

export default function DashBoard() {
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedLoan, setSelectedLoan] = useState(null);

  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsLoan, setDetailsLoan] = useState(null);

  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const triggerToast = (message) => {
    setToastMessage(message);
    setShowToast(false);
  
    setTimeout(() => {
      setShowToast(true);
    }, 10);
  
    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  };

  const handleCreateLoan = () => {
    setModalMode("create");
    setSelectedLoan(null);
    setIsLoanModalOpen(true);
  };

  const handleEditLoan = (loan) => {
    setModalMode("edit");
    setSelectedLoan(loan);
    setIsLoanModalOpen(true);
  };

  const handleCloseLoanModal = () => {
    setIsLoanModalOpen(false);
    setSelectedLoan(null);
  };

  const handleViewLoanDetails = (loan) => {
    setDetailsLoan(loan);
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setDetailsLoan(null);
  };

  return (
    <div className="dashboard-container">
      <Intro />

      <div className="dashboard-layout">
        <div className="dashboard-main">
          <div className="card pipeline-section">
            <RecoveryPipeline />
          </div>

          <div className="card loans-section">
            <OverdueLoans
              onCreateLoan={handleCreateLoan}
              onEditLoan={handleEditLoan}
              onViewLoanDetails={handleViewLoanDetails}
            />
          </div>
        </div>

        <div className="dashboard-side">
          <div className="card alerts-section">
            <AlertsPanel />
          </div>

          <div className="card assign-section">
            <AssignLoanDashboard />
          </div>
        </div>
      </div>

      {isLoanModalOpen && (
        <LoanModal onClose={handleCloseLoanModal}>
          <Form
            update={modalMode === "edit"}
            initialData={selectedLoan}
            onClose={handleCloseLoanModal}
            showToast={triggerToast}
          />
        </LoanModal>
      )}

      {isDetailsModalOpen && (
        <LoanModal onClose={handleCloseDetailsModal}>
          <LoanDetailsModal
            loan={detailsLoan}
            onClose={handleCloseDetailsModal}
          />
        </LoanModal>
      )}

      <div className={`dashboard-toast ${showToast ? "show" : ""}`}>
        <div className="dashboard-toast-icon">✓</div>
        <div className="dashboard-toast-text">{toastMessage}</div>
      </div>
    </div>
  );
}
import "./loanModal.css";

export default function LoanModal({ children, onClose }) {
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains("loan-modal-overlay")) {
      onClose();
    }
  };

  return (
    <div className="loan-modal-overlay" onClick={handleOverlayClick}>
      <div className="loan-modal-content">
        <button
          className="loan-modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        {children}
      </div>
    </div>
  );
}
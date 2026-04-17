import "./loanDetailsModal.css";

export default function LoanDetailsModal({ loan }) {
  if (!loan) return null;

  const getStatusClass = (status) => {
    const value = String(status || "").toLowerCase();

    if (value.includes("paid")) return "paid";
    if (value.includes("partial")) return "partial";
    if (value.includes("missed")) return "missed";
    if (value.includes("critical")) return "critical";
    if (value.includes("pending")) return "pending";
    if (value.includes("negotiation")) return "negotiation";
    if (value.includes("overdue")) return "overdue";

    return "default";
  };

  return (
    <div className="loan-details-luxury">
      <div className="loan-hero">
        <div className="loan-hero-content">
          <div className="loan-hero-badge">Recovery Case Details</div>
          <h2 className="loan-hero-title">{loan.customerName || "Customer"}</h2>
          <p className="loan-hero-subtitle">
            Detailed overview of the borrower, repayment position, assigned recovery information, and transaction history.
          </p>

          <div className="loan-hero-meta">
            <div className="hero-meta-pill">
              <span>Loan ID</span>
              <strong>{loan.loanId || "-"}</strong>
            </div>

            <div className="hero-meta-pill">
              <span>Status</span>
              <strong>{loan.status || "-"}</strong>
            </div>

            <div className="hero-meta-pill">
              <span>Assigned To</span>
              <strong>{loan.agent || loan.agentId || "Not Assigned"}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ===== STATS ===== */}
      <div className="loan-stats-grid">
        <div className="loan-stat-card primary">
          <span className="loan-stat-label">Outstanding Amount</span>
          <h3>
            {loan.amountDue || loan.amount
              ? `₹${loan.amountDue || loan.amount}`
              : "-"}
          </h3>
          <p>Current unpaid amount under recovery follow-up</p>
        </div>

        <div className="loan-stat-card">
          <span className="loan-stat-label">Paid Amount</span>
          <h3>{loan.paidAmount ? `₹${loan.paidAmount}` : "-"}</h3>
          <p>Total collected against this loan so far</p>
        </div>

        <div className="loan-stat-card">
          <span className="loan-stat-label">Tenure</span>
          <h3>{loan.tenure ? `${loan.tenure} Months` : "-"}</h3>
          <p>Original repayment duration for this account</p>
        </div>

        <div className="loan-stat-card">
          <span className="loan-stat-label">Interest Rate</span>
          <h3>{loan.interest ? `${loan.interest}%` : "-"}</h3>
          <p>Applicable rate on the active loan account</p>
        </div>
      </div>

      {/* ===== DETAILS ===== */}
      <div className="loan-details-grid">
        <div className="loan-panel">
          <div className="panel-head">
            <h3>Customer Information</h3>
            <div className="panel-line"></div>
          </div>

          <div className="info-luxury-grid">
            <div className="luxury-info-item">
              <span>Customer Name</span>
              <strong>{loan.customerName || "-"}</strong>
            </div>

            <div className="luxury-info-item">
              <span>Phone Number</span>
              <strong>{loan.customerPhone || "-"}</strong>
            </div>

            <div className="luxury-info-item">
              <span>Loan Type</span>
              <strong>{loan.loanType || "-"}</strong>
            </div>

            <div className="luxury-info-item">
              <span>Due Date</span>
              <strong>{loan.dueDate || "-"}</strong>
            </div>
          </div>
        </div>

        <div className="loan-panel">
          <div className="panel-head">
            <h3>Recovery & Assignment</h3>
            <div className="panel-line"></div>
          </div>

          <div className="info-luxury-grid">
            <div className="luxury-info-item">
              <span>Assigned Agent</span>
              <strong>{loan.agent || loan.agentId || "Not Assigned"}</strong>
            </div>

            <div className="luxury-info-item">
              <span>EMI</span>
              <strong>{loan.emi ? `₹${loan.emi}` : "-"}</strong>
            </div>

            <div className="luxury-info-item">
              <span>Loan Status</span>
              <strong>
                <span
                  className={`case-status-badge ${getStatusClass(
                    loan.status
                  )}`}
                >
                  {loan.status || "-"}
                </span>
              </strong>
            </div>

            <div className="luxury-info-item">
              <span>Total Amount</span>
              <strong>{loan.amount ? `₹${loan.amount}` : "-"}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* ===== HISTORY ===== */}
      <div className="history-panel">
        <div className="history-head">
          <div>
            <p className="history-label">Timeline</p>
            <h3>Payment History</h3>
          </div>
          <div className="history-count">
            {loan.paymentHistory?.length || 0} Entries
          </div>
        </div>

        <div className="history-table-wrap">
          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loan.paymentHistory && loan.paymentHistory.length > 0 ? (
                loan.paymentHistory.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.date}</td>
                    <td>{payment.amount ? `₹${payment.amount}` : "-"}</td>
                    <td>{payment.method}</td>
                    <td>
                      <span
                        className={`payment-badge ${getStatusClass(
                          payment.status
                        )}`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="empty-history">
                    No payment history available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
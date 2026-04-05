import "./loanDetailsModal.css";

export default function LoanDetailsModal({ loan }) {
  if (!loan) return null;

  return (
    <div className="loan-details-container">
      <div className="loan-details-header">
        <div>
          <h2 className="loan-details-title">Loan Details</h2>
          <p className="loan-details-subtitle">
            Complete overview of selected loan
          </p>
        </div>
      </div>

      <div className="loan-details-grid">
        <div className="detail-card">
          <span className="detail-label">Loan ID</span>
          <span className="detail-value">{loan.loanId}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Loan Type</span>
          <span className="detail-value">{loan.loanType}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Customer Name</span>
          <span className="detail-value">{loan.customerName}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Customer Phone</span>
          <span className="detail-value">{loan.customerPhone}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Loan Amount</span>
          <span className="detail-value">{loan.amount}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Paid Amount</span>
          <span className="detail-value">{loan.paidAmount}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Interest</span>
          <span className="detail-value">{loan.interest}%</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Tenure</span>
          <span className="detail-value">{loan.tenure} months</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">EMI</span>
          <span className="detail-value">{loan.emi}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Due Date</span>
          <span className="detail-value">{loan.dueDate}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Agent ID</span>
          <span className="detail-value">{loan.agentId}</span>
        </div>

        <div className="detail-card">
          <span className="detail-label">Status</span>
          <span className="detail-value">{loan.status}</span>
        </div>
      </div>

      <div className="payment-history-section">
        <h3 className="payment-history-title">Payment History</h3>

        <div className="payment-history-table-wrapper">
          <table className="payment-history-table">
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {loan.paymentHistory?.map((payment) => (
                <tr key={payment.id}>
                  <td>PMT-{payment.id}</td>
                  <td>{payment.date}</td>
                  <td>{payment.amount}</td>
                  <td>{payment.method}</td>
                  <td>
                    <span
                      className={`payment-status ${payment.status.toLowerCase()}`}
                    >
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
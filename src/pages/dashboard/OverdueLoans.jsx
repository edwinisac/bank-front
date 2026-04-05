import "./overdueLoans.css";
import { FaWhatsapp, FaSms, FaLink } from "react-icons/fa";
import { LiaEdit } from "react-icons/lia";

export default function OverdueLoans({
  onCreateLoan,
  onEditLoan,
  onViewLoanDetails,
}) {
  const loans = [
    {
      loanId: "Loan1032",
      loanType: "Personal",
      customerName: "Joan Dee",
      customerPhone: "9876543210",
      amount: "20000",
      tenure: "12",
      interest: "10",
      paidAmount: "5000",
      agentId: "AG001",
      status: "Critical",
      amountDue: "$20,000",
      statusClass: "critical",
      agent: "Amanda Lee",
      avatar: "https://i.pravatar.cc/40?img=12",
      selectable: false,
      emi: "$1,800",
      dueDate: "2026-04-15",
      paymentHistory: [
        { id: 1, date: "2026-01-10", amount: "$2,000", method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-10", amount: "$2,000", method: "Bank Transfer", status: "Paid" },
        { id: 3, date: "2026-03-10", amount: "$1,000", method: "Cash", status: "Partial" },
      ],
    },
    {
      loanId: "Loan0671",
      loanType: "Home",
      customerName: "Joas Aeornse",
      customerPhone: "9876543211",
      amount: "50000",
      tenure: "24",
      interest: "8",
      paidAmount: "20000",
      agentId: "AG002",
      status: "Pending",
      amountDue: "$20,000",
      statusClass: "pending",
      agent: "Sarah Lee",
      avatar: "https://i.pravatar.cc/40?img=32",
      selectable: false,
      emi: "$2,400",
      dueDate: "2026-04-20",
      paymentHistory: [
        { id: 1, date: "2026-01-05", amount: "$2,400", method: "Card", status: "Paid" },
        { id: 2, date: "2026-02-05", amount: "$2,400", method: "UPI", status: "Paid" },
        { id: 3, date: "2026-03-05", amount: "$0", method: "-", status: "Missed" },
      ],
    },
    {
      loanId: "Loan0225",
      loanType: "Vehicle",
      customerName: "Sarah Lee",
      customerPhone: "9876543212",
      amount: "30000",
      tenure: "18",
      interest: "9",
      paidAmount: "10000",
      agentId: "AG003",
      status: "Under negotiation",
      amountDue: "$20,000",
      statusClass: "negotiation",
      agent: "James Kim",
      avatar: "https://i.pravatar.cc/40?img=15",
      selectable: false,
      emi: "$1,950",
      dueDate: "2026-04-18",
      paymentHistory: [
        { id: 1, date: "2026-01-12", amount: "$1,950", method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-12", amount: "$1,950", method: "Bank Transfer", status: "Paid" },
        { id: 3, date: "2026-03-12", amount: "$500", method: "Cash", status: "Partial" },
      ],
    },
    {
      loanId: "Loan1023",
      loanType: "Personal",
      customerName: "James Kim",
      customerPhone: "9876543213",
      amount: "25000",
      tenure: "10",
      interest: "11",
      paidAmount: "12000",
      agentId: "AG001",
      status: "Pending",
      amountDue: "$20,000",
      statusClass: "pending",
      agent: "James Kim",
      avatar: "https://i.pravatar.cc/40?img=18",
      selectable: false,
      emi: "$2,700",
      dueDate: "2026-04-25",
      paymentHistory: [
        { id: 1, date: "2026-01-08", amount: "$2,700", method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-08", amount: "$2,700", method: "Card", status: "Paid" },
        { id: 3, date: "2026-03-08", amount: "$0", method: "-", status: "Missed" },
      ],
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: "$20,000",
      status: "Assign",
      statusClass: "assign",
      agent: "Assign",
      avatar: "https://i.pravatar.cc/40?img=22",
      selectable: true,
    },
  ];

  return (
    <div className="overdue-loans-card">
      <div className="overdue-header">
        <div>
          <h2 className="overdue-title">Overdue Loans</h2>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="loans-table">
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Customer Name</th>
              <th>Amount Due</th>
              <th>Status</th>
              <th>Assigned Agent</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody className="table-body">
            {loans.map((loan, index) => (
              <tr
                key={index}
                className={!loan.selectable ? "clickable-row" : ""}
                onClick={() => {
                  if (!loan.selectable) {
                    onViewLoanDetails(loan);
                  }
                }}
              >
                <td>{loan.loanId}</td>
                <td>{loan.customerName}</td>
                <td>{loan.amountDue}</td>
                <td>
                  <span className={`status-pill ${loan.statusClass}`}>
                    {loan.status}
                  </span>
                </td>
                <td>
                  <div className="agent-cell">
                    {loan.selectable ? (
                      <button
                        className="assign-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Assign
                      </button>
                    ) : (
                      <>
                        <img
                          src={loan.avatar}
                          alt={loan.agent}
                          className="agent-avatar"
                        />
                        <span className="agent-name">{loan.agent}</span>
                      </>
                    )}
                  </div>
                </td>

                <td>
                  {!loan.selectable && (
                    <div className="action-icons">
                      <button
                        className="icon-btn edit"
                        aria-label="edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditLoan(loan);
                        }}
                      >
                        <LiaEdit />
                      </button>

                      <button
                        className="icon-btn whatsapp"
                        aria-label="WhatsApp"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaWhatsapp />
                      </button>

                      <button
                        className="icon-btn sms"
                        aria-label="SMS"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaSms />
                      </button>

                      <button
                        className="icon-btn link"
                        aria-label="Copy Link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <FaLink />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="loan-button-wrap">
        <button className="create-loan-btn" onClick={onCreateLoan}>
          Create New Loan
        </button>
      </div>
    </div>
  );
}
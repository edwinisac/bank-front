import "./overdueLoans.css";
import { useEffect, useState } from "react";
import { FaWhatsapp, FaSms, FaLink } from "react-icons/fa";
import { LiaEdit } from "react-icons/lia";

export default function OverdueLoans({
  onCreateLoan,
  onEditLoan,
  onViewLoanDetails,
}) {
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  const loans = [
    {
      loanId: "Loan1032",
      loanType: "Personal",
      customerName: "Akhil Raj",
      customerPhone: "9876543210",
      amount: 20000,
      tenure: 12,
      interest: 10,
      paidAmount: 5000,
      agentId: "AG001",
      status: "Critical",
      amountDue: 20000,
      statusClass: "critical",
      agent: "Arun Nair",
      avatar: "https://i.pravatar.cc/40?img=12",
      selectable: false,
      emi: 1800,
      dueDate: "2026-04-15",
      paymentHistory: [
        { id: 1, date: "2026-01-10", amount: 2000, method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-10", amount: 2000, method: "Bank Transfer", status: "Paid" },
        { id: 3, date: "2026-03-10", amount: 1000, method: "Cash", status: "Partial" },
      ],
    },
    {
      loanId: "Loan0671",
      loanType: "Home",
      customerName: "Athira Mohan",
      customerPhone: "9876543211",
      amount: 50000,
      tenure: 24,
      interest: 8,
      paidAmount: 20000,
      agentId: "AG002",
      status: "Pending",
      amountDue: 18000,
      statusClass: "pending",
      agent: "Sreehari Das",
      avatar: "https://i.pravatar.cc/40?img=32",
      selectable: false,
      emi: 2400,
      dueDate: "2026-04-20",
      paymentHistory: [
        { id: 1, date: "2026-01-05", amount: 2400, method: "Card", status: "Paid" },
        { id: 2, date: "2026-02-05", amount: 2400, method: "UPI", status: "Paid" },
        { id: 3, date: "2026-03-05", amount: 0, method: "-", status: "Missed" },
      ],
    },
    {
      loanId: "Loan0225",
      loanType: "Vehicle",
      customerName: "Nivin Paul",
      customerPhone: "9876543212",
      amount: 30000,
      tenure: 18,
      interest: 9,
      paidAmount: 10000,
      agentId: "AG003",
      status: "Under negotiation",
      amountDue: 20000,
      statusClass: "negotiation",
      agent: "Meera Suresh",
      avatar: "https://i.pravatar.cc/40?img=15",
      selectable: false,
      emi: 1950,
      dueDate: "2026-04-18",
      paymentHistory: [
        { id: 1, date: "2026-01-12", amount: 1950, method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-12", amount: 1950, method: "Bank Transfer", status: "Paid" },
        { id: 3, date: "2026-03-12", amount: 500, method: "Cash", status: "Partial" },
      ],
    },
    {
      loanId: "Loan1023",
      loanType: "Personal",
      customerName: "Fathima Shirin",
      customerPhone: "9876543213",
      amount: 25000,
      tenure: 10,
      interest: 11,
      paidAmount: 12000,
      agentId: "AG001",
      status: "Pending",
      amountDue: 20000,
      statusClass: "pending",
      agent: "Rahul Krishnan",
      avatar: "https://i.pravatar.cc/40?img=18",
      selectable: false,
      emi: 2700,
      dueDate: "2026-04-25",
      paymentHistory: [
        { id: 1, date: "2026-01-08", amount: 2700, method: "UPI", status: "Paid" },
        { id: 2, date: "2026-02-08", amount: 2700, method: "Card", status: "Paid" },
        { id: 3, date: "2026-03-08", amount: 0, method: "-", status: "Missed" },
      ],
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: 20000,
      status: "Assign",
      statusClass: "assign",
      agent: "Assign",
      avatar: "https://i.pravatar.cc/40?img=22",
      selectable: true,
    },
  ];

  const showSuccessToast = (message) => {
    setToastMessage(message);
    setShowToast(true);
  };

  useEffect(() => {
    if (!showToast) return;

    const timer = setTimeout(() => {
      setShowToast(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, [showToast]);

  return (
    <>
      <div className="overdue-loans-card">
        <div className="overdue-header">
          <h2 className="overdue-title">Overdue Loans</h2>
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

            <tbody>
              {loans.map((loan, index) => (
                <tr
                  key={index}
                  onClick={() => {
                    if (!loan.selectable) {
                      onViewLoanDetails(loan);
                    }
                  }}
                >
                  <td>{loan.loanId}</td>
                  <td>{loan.customerName}</td>
                  <td>₹{loan.amountDue}</td>
                  <td>
                    <span className={`status-pill ${loan.statusClass}`}>
                      {loan.status}
                    </span>
                  </td>
                  <td>
                    {loan.selectable ? (
                      <button
                        className="assign-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditLoan(loan)

                  
                        }}
                      >
                        Assign
                      </button>
                    ) : (
                      <div className="agent-cell">
                        <img
                          src={loan.avatar}
                          alt={loan.agent}
                          className="agent-avatar"
                        />
                        <span className="agent-name">{loan.agent}</span>
                      </div>
                    )}
                  </td>

                  <td>
                    {!loan.selectable && (
                      <div className="action-icons">
                        <button
                          className="icon-btn edit"
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditLoan(loan);
                          }}
                          title="Edit"
                        >
                          <LiaEdit />
                        </button>

                        <button
                          className="icon-btn whatsapp"
                          onClick={(e) => {
                            e.stopPropagation();
                            showSuccessToast("Message sent successfully");
                          }}
                          title="WhatsApp"
                        >
                          <FaWhatsapp />
                        </button>

                        <button
                          className="icon-btn sms"
                          onClick={(e) => {
                            e.stopPropagation();
                            showSuccessToast("SMS sent successfully");
                          }}
                          title="SMS"
                        >
                          <FaSms />
                        </button>

                        <button
                          className="icon-btn link"
                          onClick={(e) => {
                            e.stopPropagation();
                            showSuccessToast("Link created successfully");
                          }}
                          title="Create Link"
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

      <div className={`success-toast ${showToast ? "show" : ""}`}>
        <div className="success-toast-icon">✓</div>
        <div className="success-toast-text">{toastMessage}</div>
      </div>
    </>
  );
}
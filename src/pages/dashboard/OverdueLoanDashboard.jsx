import "./overdueLoans.css";
import { FaWhatsapp, FaSms, FaLink } from "react-icons/fa";
import { LiaEdit } from "react-icons/lia";
// import { HiDotsHorizontal } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function OverdueLoans() {
  const loans = [
    {
      loanId: "Loan1032",
      customerName: "Joan Dee",
      amountDue: "$2/0.000",
      status: "Critical",
      statusClass: "critical",
      agent: "Amanda Lee",
      avatar: "https://i.pravatar.cc/40?img=12",
      selectable: false,
    },
    {
      loanId: "Loan0671",
      customerName: "Joas Aeornse",
      amountDue: "$2/0.000",
      status: "Pending",
      statusClass: "pending",
      agent: "Sarah Lee",
      avatar: "https://i.pravatar.cc/40?img=32",
      selectable: false,
    },
    {
      loanId: "Loan0225",
      customerName: "Sarah Lee",
      amountDue: "$2/0.000",
      status: "Under negotiation",
      statusClass: "negotiation",
      agent: "James Kim",
      avatar: "https://i.pravatar.cc/40?img=15",
      selectable: false,
    },
    {
      loanId: "Loan1023",
      customerName: "James Kim",
      amountDue: "$2/0.000",
      status: "Pending",
      statusClass: "pending",
      agent: "James Kim",
      avatar: "https://i.pravatar.cc/40?img=18",
      selectable: false,
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: "$2/0.000",
      status: "Assign",
      statusClass: "assign",
      agent: "Assign",
      avatar: "https://i.pravatar.cc/40?img=22",
      selectable: true,
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: "$2/0.000",
      status: "Assign",
      statusClass: "assign",
      agent: "Assign",
      avatar: "https://i.pravatar.cc/40?img=22",
      selectable: true,
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: "$2/0.000",
      status: "Assign",
      statusClass: "assign",
      agent: "Assign",
      avatar: "https://i.pravatar.cc/40?img=22",
      selectable: true,
    },
    {
      loanId: "Loan1535",
      customerName: "Loan1535",
      amountDue: "$2/0.000",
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

        {/* <div className="overdue-menu">
          <HiDotsHorizontal />
        </div> */}
      </div>

      <div className="table-wrapper">
        <table className="loans-table">
          <thead>
            <tr>
              <th>Loan ID</th>
              <th>Customer Name</th>
              <th>Amount Due</th>
              <th>Stsatus</th>
              <th>Assigned Agent</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody className="table-body">
            {loans.map((loan, index) => (
              <tr key={index}>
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
                      <button className="assign-btn">Assign</button>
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
                      <Link to="/edit-loan">
                      <button className="icon-btn edit" aria-label="edit">
                        <LiaEdit />
                      </button>
                      </Link>
                      <button
                        className="icon-btn whatsapp"
                        aria-label="WhatsApp"
                      >
                        <FaWhatsapp />
                      </button>
                      <button className="icon-btn sms" aria-label="SMS">
                        <FaSms />
                      </button>
                      <button className="icon-btn link" aria-label="Copy Link">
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
        <Link to="/create-loan">
          <button className="create-loan-btn">Create New Loan</button>
        </Link>
      </div>
    </div>
  );
}

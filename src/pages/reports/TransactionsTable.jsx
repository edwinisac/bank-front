import "./transactionsTable.css";

export default function TransactionsTable() {
  const transactions = [
    {
      id: "TXN001",
      loanId: "LN1032",
      customer: "Joan Dee",
      agent: "John Doe",
      amount: "₹15,000",
      method: "UPI",
      date: "03/04/2026",
      status: "Success",
    },
    {
      id: "TXN002",
      loanId: "LN0671",
      customer: "Arun Jose",
      agent: "Priya Nair",
      amount: "₹8,500",
      method: "Bank Transfer",
      date: "03/04/2026",
      status: "Success",
    },
    {
      id: "TXN003",
      loanId: "LN0225",
      customer: "Sarah Lee",
      agent: "Rahul Menon",
      amount: "₹12,000",
      method: "Cash",
      date: "04/04/2026",
      status: "Pending",
    },
    {
      id: "TXN004",
      loanId: "LN1023",
      customer: "James Kim",
      agent: "Meera Joseph",
      amount: "₹6,700",
      method: "Card",
      date: "05/04/2026",
      status: "Failed",
    },
    {
      id: "TXN005",
      loanId: "LN1535",
      customer: "Maria Thomas",
      agent: "Arun Thomas",
      amount: "₹21,000",
      method: "UPI",
      date: "06/04/2026",
      status: "Success",
    },
    {
      id: "TXN006",
      loanId: "LN1740",
      customer: "Kevin Jose",
      agent: "Priya Nair",
      amount: "₹9,400",
      method: "Bank Transfer",
      date: "06/04/2026",
      status: "Pending",
    },
  ];

  return (
    <div className="transactions-report">
      <div className="transactions-report-header">
        <div>
          <h2 className="transactions-report-title">All Transactions</h2>
          <p className="transactions-report-subtitle">
            Recent transaction records with loan, agent, customer, and payment
            details
          </p>
        </div>

        <button className="transactions-export-btn">Export</button>
      </div>

      <div className="transactions-table-shell">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Loan ID</th>
              <th>Customer</th>
              <th>Agent</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((txn) => (
              <tr key={txn.id}>
                <td>{txn.id}</td>
                <td>{txn.loanId}</td>
                <td>{txn.customer}</td>
                <td>{txn.agent}</td>
                <td className="amount-cell">{txn.amount}</td>
                <td>{txn.method}</td>
                <td>{txn.date}</td>
                <td>
                  <span className={`txn-status ${txn.status.toLowerCase()}`}>
                    {txn.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
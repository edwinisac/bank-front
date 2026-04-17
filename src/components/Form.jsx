import { useEffect, useState } from "react";
import "./form.css";

export default function Form({ update, onClose, initialData, showToast }) {
  const emptyForm = {
    loanId: "",
    loanType: "",
    customerName: "",
    customerPhone: "",
    amount: "",
    tenure: "",
    interest: "",
    paidAmount: "",
    agentId: "assign",
    status: "Active",
  };

  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (update && initialData) {
      setFormData({
        loanId: initialData.loanId || "",
        loanType: initialData.loanType || "",
        customerName: initialData.customerName || "",
        customerPhone: initialData.customerPhone || "",
        amount: initialData.amount || "",
        tenure: initialData.tenure || "",
        interest: initialData.interest || "",
        paidAmount: initialData.paidAmount || "",
        agentId: initialData.agentId || "assign",
        status:
          initialData.status === "Critical" ||
          initialData.status === "Pending" ||
          initialData.status === "Under negotiation"
            ? "Overdue"
            : initialData.status || "Active",
      });
    } else {
      setFormData(emptyForm);
    }

    setError("");
  }, [update, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasEmptyField = Object.values(formData).some((value) => value === "");

    if (hasEmptyField) {
      setError("Please fill all the required fields before submitting.");
      return;
    }

    if (showToast) {
      showToast(update ? "Loan updated successfully" : "Loan created successfully");
    }

    onClose();
  };

  return (
    <div className="loan-form-container">
      <div className="loan-form-header">
        <div>
          <p className="form-badge">{update ? "Edit Mode" : "New Entry"}</p>
          <h2>{update ? "Update Loan" : "Create Loan"}</h2>
          <p className="form-subtitle">
            {update
              ? "Modify the loan details and keep the information up to date."
              : "Add a new loan record with customer, repayment, and assignment details."}
          </p>
        </div>
      </div>

      <form className="loan-form" onSubmit={handleSubmit}>
        <div className="form-section">
          <h3 className="section-title">Loan Information</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>Loan ID</label>
              <input
                type="text"
                name="loanId"
                placeholder="Enter loan ID"
                value={formData.loanId}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Loan Type</label>
              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
              >
                <option value="">Select loan type</option>
                <option value="Personal">Personal</option>
                <option value="Home">Home</option>
                <option value="Vehicle">Vehicle</option>
              </select>
            </div>

            <div className="input-group">
              <label>Loan Amount</label>
              <input
                type="number"
                name="amount"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Paid Amount</label>
              <input
                type="number"
                name="paidAmount"
                placeholder="Enter paid amount"
                value={formData.paidAmount}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Tenure (Months)</label>
              <input
                type="number"
                name="tenure"
                placeholder="Enter tenure"
                value={formData.tenure}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Interest Rate (%)</label>
              <input
                type="number"
                name="interest"
                placeholder="Enter interest rate"
                value={formData.interest}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">Customer Details</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>Customer Name</label>
              <input
                type="text"
                name="customerName"
                placeholder="Enter customer name"
                value={formData.customerName}
                onChange={handleChange}
              />
            </div>

            <div className="input-group">
              <label>Customer Phone</label>
              <input
                type="text"
                name="customerPhone"
                placeholder="Enter phone number"
                value={formData.customerPhone}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">Assignment & Status</h3>
          <div className="form-grid">
            <div className="input-group">
              <label>Assigned Agent</label>
              <select
                name="agentId"
                value={formData.agentId}
                onChange={handleChange}
              >
                <option value="assign">-- Select Agent --</option>
                <option value="AG001">AG001</option>
                <option value="AG002">AG002</option>
                <option value="AG003">AG003</option>
              </select>
            </div>

            <div className="input-group">
              <label>Loan Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Closed">Closed</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {update ? "Update Loan" : "Create Loan"}
          </button>

          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
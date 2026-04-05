import { useEffect, useState } from "react";
import "./form.css";

const emptyFormData = {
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

export default function Form({ update, initialData, onClose }) {
  const [formData, setFormData] = useState(emptyFormData);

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
      setFormData(emptyFormData);
    }
  }, [update, initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasEmptyField = Object.values(formData).some(
      (value) => value === "" || value === "assign"
    );

    if (hasEmptyField) {
      alert("Please fill all the fields");
      return;
    }

    if (update) {
      console.log("Updated loan:", formData);
      alert("Loan updated successfully");
    } else {
      console.log("Created loan:", formData);
      alert("Loan created successfully");
    }

    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <div className="loan-form-container">
      <form className="loan-form" onSubmit={handleSubmit}>
        <h2>{update ? "Update" : "Create"} Loan</h2>

        <div className="form-grid">
          <input
            type="text"
            name="loanId"
            placeholder="Loan ID"
            value={formData.loanId}
            onChange={handleChange}
          />

          <select
            name="loanType"
            value={formData.loanType}
            onChange={handleChange}
          >
            <option value="">Select Loan Type</option>
            <option value="Personal">Personal</option>
            <option value="Home">Home</option>
            <option value="Vehicle">Vehicle</option>
          </select>

          <input
            type="text"
            name="customerName"
            placeholder="Customer Name"
            value={formData.customerName}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="customerPhone"
            placeholder="Customer Phone"
            value={formData.customerPhone}
            onChange={handleChange}
          />

          <input
            type="number"
            name="amount"
            placeholder="Loan Amount"
            value={formData.amount}
            onChange={handleChange}
          />

          <input
            type="number"
            name="tenure"
            placeholder="Tenure (months)"
            value={formData.tenure}
            onChange={handleChange}
          />

          <input
            type="number"
            name="interest"
            placeholder="Interest (%)"
            value={formData.interest}
            onChange={handleChange}
          />

          <input
            type="number"
            name="paidAmount"
            placeholder="Paid Amount"
            value={formData.paidAmount}
            onChange={handleChange}
          />

          <select
            name="agentId"
            value={formData.agentId}
            onChange={handleChange}
          >
            <option value="assign">--select Agent--</option>
            <option value="AG001">AG001</option>
            <option value="AG002">AG002</option>
            <option value="AG003">AG003</option>
          </select>

          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
            <option value="Overdue">Overdue</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">
            {update ? "Update Loan" : "Create Loan"}
          </button>

          <button type="button" className="cancel-btn" onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

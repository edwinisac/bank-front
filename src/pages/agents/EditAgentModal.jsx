import { useEffect, useState } from "react";
import "./editAgentModal.css";

export default function EditAgentModal({ agent, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    employeeId: "",
    status: "Active",
  });

  useEffect(() => {
    if (agent) {
      setFormData({
        name: agent.name || "",
        email: agent.email || "",
        phone: agent.phone || "",
        area: agent.area || "",
        employeeId: agent.employeeId || "",
        status: agent.status || "Active",
      });
    }
  }, [agent]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Agent:", formData);
    alert("Agent updated successfully");
    onClose();
  };

  if (!agent) return null;

  return (
    <div
      className="edit-agent-modal-overlay"
      onClick={(e) => {
        if (e.target.classList.contains("edit-agent-modal-overlay")) {
          onClose();
        }
      }}
    >
      <div className="edit-agent-modal">
        <button className="edit-agent-close" onClick={onClose}>
          ×
        </button>

        <h2>Edit Agent</h2>
        <p className="edit-agent-subtitle">
          Update staff details and assignment information
        </p>

        <form className="edit-agent-form" onSubmit={handleSubmit}>
          <div className="edit-agent-grid">
            <input
              type="text"
              name="name"
              placeholder="Agent Name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="area"
              placeholder="Area"
              value={formData.area}
              onChange={handleChange}
            />

            <input
              type="text"
              name="employeeId"
              placeholder="Employee ID"
              value={formData.employeeId}
              onChange={handleChange}
            />

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="edit-agent-actions">
            <button type="submit" className="save-agent-btn">
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-agent-btn"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
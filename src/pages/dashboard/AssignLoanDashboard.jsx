import { useState } from "react";
import "./assignLoanDashboard.css";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const loanOptions = ["LN-1001", "LN-1002", "LN-1003", "LN-1004", "LN-1005"];

const agentOptions = [
  "Arun Thomas",
  "Maya Joseph",
  "Nithin Raj",
  "Sandra Paul",
  "Vivek Das",
];

function SearchableSelect({
  label,
  value,
  setValue,
  options,
  isOpen,
  setIsOpen,
}) {
  const filteredOptions = options.filter((item) =>
    item.toLowerCase().includes(value.toLowerCase())
  );

  const handleSelect = (item) => {
    setValue(item);
    setIsOpen(false);
  };

  return (
    <div className="field-group">
      <div className="input-wrapper">
        <input
          type="text"
          placeholder={label}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="assign-input"
        />

        <button
          type="button"
          className="dropdown-btn"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiChevronUp /> : <FiChevronDown />}
        </button>
      </div>

      {isOpen && (
        <div className="dropdown-list">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((item, index) => (
              <div
                key={index}
                className="dropdown-item"
                onClick={() => handleSelect(item)}
              >
                {item}
              </div>
            ))
          ) : (
            <div className="dropdown-item no-result">No matching options</div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AssignLoanDashboard() {
  const [loanId, setLoanId] = useState("");
  const [agentName, setAgentName] = useState("");
  const [loanOpen, setLoanOpen] = useState(false);
  const [agentOpen, setAgentOpen] = useState(false);

  const handleAssign = () => {
    console.log("Assigned:", {
      loanId,
      agentName,
    });
  };

  return (
    <div className="assign-card">
      <h2 className="assign-title">Assign Loan to Agent</h2>

      <SearchableSelect
        label="Loan ID"
        value={loanId}
        setValue={setLoanId}
        options={loanOptions}
        isOpen={loanOpen}
        setIsOpen={setLoanOpen}
      />

      <SearchableSelect
        label="Select Agent"
        value={agentName}
        setValue={setAgentName}
        options={agentOptions}
        isOpen={agentOpen}
        setIsOpen={setAgentOpen}
      />

      <button className="assign-button" onClick={handleAssign}>
        Assign
      </button>
    </div>
  );
}

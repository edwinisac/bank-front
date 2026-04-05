import { useState } from "react";
import AgentCard from "./AgentCard";
import EditAgentModal from "./EditAgentModal";
import "./agentsDisplay.css";

export default function AgentsDisplay() {
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const agentsData = [
    {
      id: 1,
      name: "John Doe",
      image: "https://i.pravatar.cc/150?u=john",
      age: 32,
      area: "Area 1",
      phone: "+91 9876543210",
      email: "john.doe@bankapp.com",
      employeeId: "AGT001",
      status: "Active",
      totalCollection: 760000,
      successRate: 96,
      currentMonthCollection: 60000,
      collectedToday: 5000,
      assignedLoans: 24,
      pendingCases: 6,
      joiningDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Priya Nair",
      image: "https://i.pravatar.cc/150?",
      age: 29,
      area: "Area 2",
      phone: "+91 9123456780",
      email: "priya.nair@bankapp.com",
      employeeId: "AGT002",
      status: "Active",
      totalCollection: 540000,
      successRate: 91,
      currentMonthCollection: 45000,
      collectedToday: 3500,
      assignedLoans: 18,
      pendingCases: 4,
      joiningDate: "2023-09-10",
    },
    {
      id: 3,
      name: "Arun Thomas",
      image: "https://i.pravatar.cc/150?",
      age: 35,
      area: "Area 3",
      phone: "+91 9988776655",
      email: "arun.thomas@bankapp.com",
      employeeId: "AGT003",
      status: "Inactive",
      totalCollection: 880000,
      successRate: 89,
      currentMonthCollection: 52000,
      collectedToday: 0,
      assignedLoans: 20,
      pendingCases: 8,
      joiningDate: "2022-06-21",
    },
    {
      id: 4,
      name: "Meera Joseph",
      age: 31,
      area: "Area 4",
      phone: "+91 9012345678",
      email: "meera.joseph@bankapp.com",
      employeeId: "AGT004",
      status: "Active",
      totalCollection: 690000,
      successRate: 94,
      currentMonthCollection: 58000,
      collectedToday: 4200,
      assignedLoans: 22,
      pendingCases: 5,
      joiningDate: "2023-03-05",
    },
    {
      id: 5,
      name: "Rahul Menon",
      age: 38,
      area: "Area 5",
      phone: "+91 9090909090",
      email: "rahul.menon@bankapp.com",
      employeeId: "AGT005",
      status: "Active",
      totalCollection: 910000,
      successRate: 97,
      currentMonthCollection: 70000,
      collectedToday: 6300,
      assignedLoans: 28,
      pendingCases: 3,
      joiningDate: "2021-11-12",
    },
  ];

  const handleEditOpen = (agent) => {
    setSelectedAgent(agent);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setSelectedAgent(null);
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="agent-display-container">
        {agentsData.map((agent) => (
          <AgentCard key={agent.id} agent={agent} onEdit={handleEditOpen} />
        ))}
      </div>

      {isModalOpen && (
        <EditAgentModal agent={selectedAgent} onClose={handleCloseModal} />
      )}
    </>
  );
}
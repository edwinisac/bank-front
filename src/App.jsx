import { Route, Routes } from "react-router-dom";
import "./App.css";
import AuthPage from "./pages/login/AuthPage";
import DashBoard from "./pages/dashboard/DashBoard";
import AgentsDisplay from "./pages/agents/AgentsDisplay";
import MainLayout from "./Layout/MainLayout";
import LoanCreateForm from "./pages/create-loan/LoanCreation";
import EditLoan from "./pages/edit-loan/EditLoan";
import ReportDisplay from "./pages/reports/ReportDisplay";
import { useEffect, useState } from "react";
import axios from "axios";
import Protection from "./protection/Protect";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get("http://localhost:5000/users");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users", error);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route element={<Protection />}>
            <Route index element={<DashBoard />} />
            <Route path="/agents" element={<AgentsDisplay />} />
            <Route path="/create-loan" element={<LoanCreateForm />} />
            <Route path="/edit-loan" element={<EditLoan />} />
            <Route path="/reports" element={<ReportDisplay />} />
          </Route>
        </Route>
        <Route path="/login" element={<AuthPage users={users} />} />
      </Routes>
    </>
  );
}

export default App;

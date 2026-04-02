import { Route, Routes } from "react-router-dom";
import "./App.css";
import AuthPage from "./pages/login/AuthPage";
import DashBoard from "./pages/dashboard/DashBoard";
import AgentsDisplay from "./pages/agents/AgentsDisplay";
import MainLayout from "./Layout/MainLayout";
import LoanCreateForm from "./pages/create-loan/LoanCreation";
import EditLoan from "./pages/edit-loan/EditLoan";
import ReportDisplay from "./pages/reports/ReportDisplay";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashBoard />} />
          <Route path="/agents" element={<AgentsDisplay/>} />
          <Route path="/create-loan" element={<LoanCreateForm/>}/>
          <Route path="/edit-loan" element={<EditLoan/>}/>
          <Route path="/reports" element={<ReportDisplay/>}/>
        </Route>
        <Route path="/login" element={<AuthPage />} />x{" "}
      </Routes>
    </>
  );
}

export default App;

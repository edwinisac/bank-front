import { Route, Routes } from "react-router-dom";
import "./App.css";
import AuthPage from "./pages/login/AuthPage";
import DashBoard from "./pages/dashboard/DashBoard";
import AgentsDisplay from "./pages/agents/AgentsDisplay";
import MainLayout from "./Layout/MainLayout";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashBoard />} />
          <Route path="/agents" element={<AgentsDisplay/>} />
        </Route>
        <Route path="/login" element={<AuthPage />} />x{" "}
      </Routes>
    </>
  );
}

export default App;

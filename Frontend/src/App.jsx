import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import FeedbackPage from "./components/FeedbackPage";
import ThankYouPage from "./components/ThankyouPage";
import AdminDashboard from "./components/AdminDashboard";
import EmployeeDashboard from "./components/EmployeeDashBoard";
import AuthorityDashboardWrapper from "./components/AuthorityDashboardWrapper"; // ✅ added missing import

export default function App() {
  const userType = localStorage.getItem("userType");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginForm />} />
        <Route path="/register" element={<RegisterForm />} />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/feedback/:service" element={<FeedbackPage />} />
        <Route path="/thanks" element={<ThankYouPage />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
       <Route path="/authority-dashboard/:department" element={<AuthorityDashboardWrapper />} />
      </Routes>
    </Router>
  );
}
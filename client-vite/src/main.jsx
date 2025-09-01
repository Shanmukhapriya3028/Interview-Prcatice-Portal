import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./pages/App"; // contains Navbar + Outlet
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Forum from "./pages/ForumPage";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import MCQPage from "./pages/MCQPage";
import PracticePage from "./pages/PracticePage";
import ResumeQuestions from "./components/ResumeQuestions";
import RoleQuestionBank from "./components/RoleQuestionBank";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import { AuthProvider } from "./context/AuthContext";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected app layout (with navbar) */}
          <Route path="/app" element={<App />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="resume" element={<ResumeQuestions />} />
            <Route path="practice" element={<PracticePage />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="forum" element={<Forum />} />

            {/* Jobs */}
            <Route path="jobs" element={<Jobs />} />
            <Route path="jobs/:id" element={<JobDetails />} />

            {/* MCQ & Question Bank */}
            <Route path="mcq" element={<MCQPage />} />
            <Route path="question-bank" element={<RoleQuestionBank />} />
          </Route>

          {/* Catch-all → Home */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);

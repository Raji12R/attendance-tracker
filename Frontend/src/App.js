import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Attendance from "./components/Attendance";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  // Login
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="container-fluid">

      {/* Header */}
      <div className="bg-primary text-white p-3 shadow">

        <div className="d-flex justify-content-between align-items-center">

          <h2 className="m-0">
            🎓 Student Attendance Management System
          </h2>

          <button
            className="btn btn-danger"
            onClick={() => setIsLoggedIn(false)}
          >
            Logout
          </button>

        </div>

      </div>

      {/* Navigation */}
      <div className="text-center my-4">

        <button
          className={`btn me-2 ${
            page === "dashboard"
              ? "btn-primary"
              : "btn-outline-primary"
          }`}
          onClick={() => setPage("dashboard")}
        >
          📊 Dashboard
        </button>

        <button
          className={`btn me-2 ${
            page === "students"
              ? "btn-success"
              : "btn-outline-success"
          }`}
          onClick={() => setPage("students")}
        >
          👨‍🎓 Students
        </button>

        <button
          className={`btn ${
            page === "attendance"
              ? "btn-warning"
              : "btn-outline-warning"
          }`}
          onClick={() => setPage("attendance")}
        >
          📅 Attendance
        </button>

      </div>

      {/* Page Content */}
      <div className="container">

        {page === "dashboard" && <Dashboard />}

        {page === "students" && <Students />}

        {page === "attendance" && <Attendance />}

      </div>

      {/* Footer */}
      <footer className="text-center mt-5 mb-3 text-muted">
        <hr />
        <p>© 2026 Student Attendance Management System</p>
      </footer>

    </div>
  );
}

export default App;
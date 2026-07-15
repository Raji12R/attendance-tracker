import React, { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    fetchStudents();
    fetchAttendance();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:8081/students")
      .then((res) => setStudents(res.data))
      .catch((err) => console.log(err));
  };

  const fetchAttendance = () => {
    axios
      .get("http://localhost:8081/attendance")
      .then((res) => setAttendance(res.data))
      .catch((err) => console.log(err));
  };

  const today = new Date().toISOString().split("T")[0];

  const todayAttendance = attendance.filter(
    (att) => att.date === today
  );

  const totalStudents = students.length;

  const presentCount = todayAttendance.filter(
    (att) => att.status === "Present"
  ).length;

  const absentCount = todayAttendance.filter(
    (att) => att.status === "Absent"
  ).length;

  const percentage =
    totalStudents === 0
      ? 0
      : Math.round((presentCount / totalStudents) * 100);

  return (
    <div className="container mt-4">

      <h2 className="text-center text-primary mb-4">
        📊 Dashboard
      </h2>

      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card shadow text-center p-4 bg-primary text-white">
            <h2>👨‍🎓</h2>
            <h5>Total Students</h5>
            <h3>{totalStudents}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow text-center p-4 bg-success text-white">
            <h2>✅</h2>
            <h5>Present</h5>
            <h3>{presentCount}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow text-center p-4 bg-danger text-white">
            <h2>❌</h2>
            <h5>Absent</h5>
            <h3>{absentCount}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card shadow text-center p-4 bg-warning">
            <h2>📈</h2>
            <h5>Attendance %</h5>
            <h3>{percentage}%</h3>
          </div>
        </div>

      </div>

      <div className="card shadow p-4 mt-4">

        <h4 className="mb-3">
          Today's Attendance
        </h4>

        <table className="table table-striped">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Student ID</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {todayAttendance.length > 0 ? (

              todayAttendance.map((att) => (

                <tr key={att.id}>
                  <td>{att.id}</td>
                  <td>{att.studentId}</td>
                  <td>{att.date}</td>

                  <td>

                    {att.status === "Present" ? (

                      <span className="badge bg-success">
                        Present
                      </span>

                    ) : (

                      <span className="badge bg-danger">
                        Absent
                      </span>

                    )}

                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="4" className="text-center">
                  No Attendance Found Today
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;
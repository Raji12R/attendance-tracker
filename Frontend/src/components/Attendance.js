import React, { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendanceList, setAttendanceList] = useState([]);

  const [form, setForm] = useState({
    id: null,
    studentId: "",
    date: "",
    status: "Present",
  });

  const [isEdit, setIsEdit] = useState(false);
  const [filterDate, setFilterDate] = useState("");
  const [search, setSearch] = useState("");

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
      .then((res) => setAttendanceList(res.data))
      .catch((err) => console.log(err));
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEdit) {
      axios
        .put(`http://localhost:8081/attendance/${form.id}`, form)
        .then(() => {
          fetchAttendance();
          resetForm();
        })
        .catch((err) => console.log(err));
    } else {
      axios
        .post("http://localhost:8081/attendance", form)
        .then(() => {
          fetchAttendance();
          resetForm();
        })
        .catch((err) => console.log(err));
    }
  };

  const handleEdit = (attendance) => {
    setForm(attendance);
    setIsEdit(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this attendance?")) {
      axios
        .delete(`http://localhost:8081/attendance/${id}`)
        .then(() => {
          fetchAttendance();
        })
        .catch((err) => console.log(err));
    }
  };

  const resetForm = () => {
    setForm({
      id: null,
      studentId: "",
      date: "",
      status: "Present",
    });
    setIsEdit(false);
  };

  const filteredAttendance = attendanceList.filter((att) => {
    const student = students.find(
      (s) => s.id === Number(att.studentId)
    );

    const matchesDate =
      filterDate === "" || att.date === filterDate;

    const matchesSearch =
      search === "" ||
      (student &&
        (student.name.toLowerCase().includes(search.toLowerCase()) ||
          student.department
            .toLowerCase()
            .includes(search.toLowerCase())));

    return matchesDate && matchesSearch;
  });

  return (
    <div className="container mt-4">

      <div className="card shadow p-4 mb-4">

        <h3 className="text-center text-success mb-4">
          📅 Attendance Management
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-3 mb-3">
              <label className="form-label">Student</label>

              <select
                name="studentId"
                className="form-select"
                value={form.studentId}
                onChange={handleChange}
                required
              >
                <option value="">Select Student</option>

                {students.map((stu) => (
                  <option key={stu.id} value={stu.id}>
                    {stu.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Date</label>

              <input
                type="date"
                name="date"
                className="form-control"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-3 mb-3">
              <label className="form-label">Status</label>

              <select
                name="status"
                className="form-select"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
              </select>
            </div>

            <div className="col-md-3 d-flex align-items-end mb-3">
              <button className="btn btn-success w-100">
                {isEdit ? "Update" : "Save"}
              </button>
            </div>

          </div>

          {isEdit && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </form>

      </div>

      <div className="card shadow p-4">

        <div className="d-flex justify-content-between align-items-center mb-3">

          <h4>📋 Attendance Records</h4>

          <div className="d-flex gap-2">

            <input
              type="date"
              className="form-control"
              style={{ width: "200px" }}
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />

            <input
              type="text"
              className="form-control"
              style={{ width: "250px" }}
              placeholder="Search Student / Department"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

        </div>
                  <table className="table table-bordered table-hover">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Department</th>
              <th>Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredAttendance.length > 0 ? (

              filteredAttendance.map((att) => {

                const student = students.find(
                  (s) => s.id === Number(att.studentId)
                );

                return (

                  <tr key={att.id}>

                    <td>{att.id}</td>

                    <td>{student ? student.name : "Unknown"}</td>

                    <td>{student ? student.department : "-"}</td>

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

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleEdit(att)}
                      >
                        ✏ Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(att.id)}
                      >
                        🗑 Delete
                      </button>

                    </td>

                  </tr>

                );

              })

            ) : (

              <tr>
                <td colSpan="6" className="text-center">
                  No Attendance Records Found
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Attendance;
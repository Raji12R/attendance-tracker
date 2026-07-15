import React, { useEffect, useState } from "react";
import axios from "axios";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    id: null,
    name: "",
    department: "",
    year: "",
  });

  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    axios
      .get("http://localhost:8081/students")
      .then((res) => setStudents(res.data))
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
        .put(`http://localhost:8081/students/${form.id}`, form)
        .then(() => {
          fetchStudents();
          resetForm();
        })
        .catch((err) => console.log(err));
    } else {
      axios
        .post("http://localhost:8081/students", form)
        .then(() => {
          fetchStudents();
          resetForm();
        })
        .catch((err) => console.log(err));
    }
  };

  const handleEdit = (student) => {
    setForm(student);
    setIsEdit(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      axios
        .delete(`http://localhost:8081/students/${id}`)
        .then(() => {
          fetchStudents();
        })
        .catch((err) => console.log(err));
    }
  };

  const resetForm = () => {
    setForm({
      id: null,
      name: "",
      department: "",
      year: "",
    });

    setIsEdit(false);
  };

  const filteredStudents = students.filter(
    (stu) =>
      stu.name.toLowerCase().includes(search.toLowerCase()) ||
      stu.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-4">

      <div className="card shadow p-4 mb-4">

        <h3 className="text-center text-primary mb-4">
          👨‍🎓 Student Management
        </h3>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <div className="col-md-4 mb-3">
              <label className="form-label">Student Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-4 mb-3">
              <label className="form-label">Department</label>
              <input
                type="text"
                name="department"
                className="form-control"
                value={form.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2 mb-3">
              <label className="form-label">Year</label>
              <input
                type="number"
                name="year"
                className="form-control"
                value={form.year}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-2 d-flex align-items-end mb-3">
              <button className="btn btn-primary w-100">
                {isEdit ? "Update" : "Add"}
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

          <h4>📋 Student List</h4>

          <input
            type="text"
            className="form-control"
            style={{ width: "250px" }}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>
                <table className="table table-bordered table-hover">

          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filteredStudents.length > 0 ? (

              filteredStudents.map((stu) => (

                <tr key={stu.id}>

                  <td>{stu.id}</td>

                  <td>{stu.name}</td>

                  <td>{stu.department}</td>

                  <td>{stu.year}</td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(stu)}
                    >
                      ✏ Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(stu.id)}
                    >
                      🗑 Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td colSpan="5" className="text-center">
                  No Students Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Students;
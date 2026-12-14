import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  addStudent,
  updateStudent,
  deleteStudent,
} from "../features/students/studentSlice";

import {
  setSearch,
  setDepartment,
  setSemester,
  setSection,
} from "../features/filters/filterSlice";

import { selectFilteredStudents } from "../selectors/attendanceSelectors";

function StudentManagement() {
  const dispatch = useDispatch();

  const students = useSelector(selectFilteredStudents);

  const filters = useSelector((state) => state.filters);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "Computer Science",
    semester: "1",
    section: "A",
    email: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.id.trim() ||
      !form.name.trim() ||
      !form.email.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingId) {
      dispatch(updateStudent(form));
      setEditingId(null);
    } else {
      const duplicate = students.some(
        (student) => student.id === form.id
      );

      if (duplicate) {
        alert("Student ID already exists.");
        return;
      }

      dispatch(addStudent(form));
    }

    setForm({
      id: "",
      name: "",
      department: "Computer Science",
      semester: "1",
      section: "A",
      email: "",
    });
  };

  const handleEdit = (student) => {
    setForm({ ...student });
    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this student?")) {
      dispatch(deleteStudent(id));
    }
  };

  return (
    <div>
      <div className="section-heading">
        <h2>Student Management</h2>
        <p>Add, update, search and manage student records.</p>
      </div>

      <div className="panel">
        <h3>{editingId ? "Edit Student" : "Add New Student"}</h3>

        <form onSubmit={handleSubmit} className="student-form">
          <input
            name="id"
            placeholder="Student ID"
            value={form.id}
            onChange={handleChange}
            disabled={!!editingId}
            required
          />

          <input
            name="name"
            placeholder="Student Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <select
            name="department"
            value={form.department}
            onChange={handleChange}
          >
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Commerce</option>
            <option>Management</option>
          </select>

          <select
            name="semester"
            value={form.semester}
            onChange={handleChange}
          >
            {["1", "2", "3", "4", "5", "6"].map((s) => (
              <option key={s} value={s}>
                Semester {s}
              </option>
            ))}
          </select>

          <select
            name="section"
            value={form.section}
            onChange={handleChange}
          >
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <button className="primary-btn" type="submit">
            {editingId ? "Update Student" : "Add Student"}
          </button>

          {editingId && (
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setEditingId(null);
                setForm({
                  id: "",
                  name: "",
                  department: "Computer Science",
                  semester: "1",
                  section: "A",
                  email: "",
                });
              }}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="panel">
        <h3>Student Records</h3>

        <div className="filters">
          <input
            placeholder="Search by ID or name..."
            value={filters.search}
            onChange={(e) =>
              dispatch(setSearch(e.target.value))
            }
          />

          <select
            value={filters.department}
            onChange={(e) =>
              dispatch(setDepartment(e.target.value))
            }
          >
            <option value="All">All Departments</option>
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Commerce</option>
            <option>Management</option>
          </select>

          <select
            value={filters.semester}
            onChange={(e) =>
              dispatch(setSemester(e.target.value))
            }
          >
            <option value="All">All Semesters</option>

            {["1", "2", "3", "4", "5", "6"].map((s) => (
              <option key={s} value={s}>
                Semester {s}
              </option>
            ))}
          </select>

          <select
            value={filters.section}
            onChange={(e) =>
              dispatch(setSection(e.target.value))
            }
          >
            <option value="All">All Sections</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Section</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.section}</td>
                  <td>{student.email}</td>

                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(student)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="7">No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default StudentManagement;
import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  markAttendance,
  saveAttendance,
} from "../features/attendance/attendanceSlice";

import {
  setDate,
  setSubject,
  setSemester,
  setSection,
} from "../features/filters/filterSlice";

function MarkAttendance() {
  const dispatch = useDispatch();

  const students = useSelector(
    (state) => state.students.students
  );

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const records = useSelector(
    (state) => state.attendance.records
  );

  const filters = useSelector(
    (state) => state.filters
  );

  const loading = useSelector(
    (state) => state.attendance.loading
  );

  const [statuses, setStatuses] = useState({});

  const classStudents = students.filter(
    (student) =>
      student.semester === filters.semester &&
      student.section === filters.section
  );

  const handleStatus = (id, status) => {
    setStatuses({
      ...statuses,
      [id]: status,
    });
  };

  const handleSave = () => {
    if (filters.semester === "All" || filters.section === "All") {
      alert("Please select a semester and section.");
      return;
    }

    if (!filters.subject || filters.subject === "All") {
      alert("Please select a subject.");
      return;
    }

    if (!filters.date) {
      alert("Please select a date.");
      return;
    }

    classStudents.forEach((student) => {
      dispatch(
        markAttendance({
          id: `${student.id}-${filters.subject}-${filters.date}`,
          studentId: student.id,
          studentName: student.name,
          subject: filters.subject,
          date: filters.date,
          semester: student.semester,
          section: student.section,
          status: statuses[student.id] || "P",
        })
      );
    });

    alert("Attendance saved successfully!");
  };

  const handleApiSave = async () => {
    try {
      await dispatch(saveAttendance(records)).unwrap();
      alert("Attendance sent to API successfully!");
    } catch {
      alert("API save failed. Please try again.");
    }
  };

  const todayRecords = records.filter(
    (record) =>
      record.date === filters.date &&
      record.subject === filters.subject
  );

  return (
    <div>
      <div className="section-heading">
        <h2>Mark Attendance</h2>
        <p>Manage daily student attendance.</p>
      </div>

      <div className="panel">
        <h3>Attendance Details</h3>

        <div className="filters">
          <input
            type="date"
            value={filters.date}
            onChange={(e) =>
              dispatch(setDate(e.target.value))
            }
          />

          <select
            value={filters.subject}
            onChange={(e) =>
              dispatch(setSubject(e.target.value))
            }
          >
            <option value="All">Select Subject</option>

            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>

          <select
            value={filters.semester}
            onChange={(e) =>
              dispatch(setSemester(e.target.value))
            }
          >
            <option value="All">Select Semester</option>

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
            <option value="All">Select Section</option>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>
        </div>
      </div>

      <div className="panel">
        <h3>Student Attendance List</h3>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Attendance Status</th>
              </tr>
            </thead>

            <tbody>
              {classStudents.map((student) => {
                const existing = todayRecords.find(
                  (record) =>
                    record.studentId === student.id
                );

                const currentStatus =
                  statuses[student.id] ||
                  existing?.status ||
                  "P";

                return (
                  <tr key={student.id}>
                    <td>{student.id}</td>
                    <td>{student.name}</td>

                    <td>
                      <select
                        className="status-select"
                        value={currentStatus}
                        onChange={(e) =>
                          handleStatus(
                            student.id,
                            e.target.value
                          )
                        }
                      >
                        <option value="P">Present (P)</option>
                        <option value="A">Absent (A)</option>
                        <option value="PL">
                          Internship Placed (PL)
                        </option>
                        <option value="E">
                          Official Engagement (E)
                        </option>
                      </select>
                    </td>
                  </tr>
                );
              })}

              {classStudents.length === 0 && (
                <tr>
                  <td colSpan="3">
                    No students registered in this class.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="button-group">
          <button
            className="primary-btn"
            onClick={handleSave}
          >
            Save Attendance
          </button>

          <button
            className="secondary-btn"
            onClick={handleApiSave}
            disabled={loading || records.length === 0}
          >
            {loading ? "Saving..." : "Save Through API"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MarkAttendance;
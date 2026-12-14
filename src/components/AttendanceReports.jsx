import { useSelector, useDispatch } from "react-redux";

import {
  setSearch,
  setSubject,
  setDateRange,
  setThreshold,
} from "../features/filters/filterSlice";

import {
  selectStudentAttendance,
} from "../selectors/attendanceSelectors";

function AttendanceReports() {
  const dispatch = useDispatch();

  const records = useSelector(
    (state) => state.attendance.records
  );

  const students = useSelector(selectStudentAttendance);

  const filters = useSelector(
    (state) => state.filters
  );

  const subjects = useSelector(
    (state) => state.subjects.subjects
  );

  const filteredRecords = records.filter((record) => {
    const studentMatch =
      record.studentName
        .toLowerCase()
        .includes(filters.search.toLowerCase()) ||
      record.studentId
        .toLowerCase()
        .includes(filters.search.toLowerCase());

    const subjectMatch =
      filters.subject === "All" ||
      record.subject === filters.subject;

    const startMatch =
      !filters.startDate ||
      record.date >= filters.startDate;

    const endMatch =
      !filters.endDate ||
      record.date <= filters.endDate;

    return (
      studentMatch &&
      subjectMatch &&
      startMatch &&
      endMatch
    );
  });

  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Student Name",
      "Subject",
      "Date",
      "Status",
    ];

    const rows = filteredRecords.map((record) => [
      record.studentId,
      record.studentName,
      record.subject,
      record.date,
      record.status,
    ]);

    const csv = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "attendance-report.csv";

    link.click();

    URL.revokeObjectURL(link.href);
  };

  return (
    <div>
      <div className="section-heading">
        <h2>Attendance Reports</h2>
        <p>View and export student attendance records.</p>
      </div>

      <div className="panel">
        <h3>Report Filters</h3>

        <div className="filters">
          <input
            placeholder="Search student..."
            value={filters.search}
            onChange={(e) =>
              dispatch(setSearch(e.target.value))
            }
          />

          <select
            value={filters.subject}
            onChange={(e) =>
              dispatch(setSubject(e.target.value))
            }
          >
            <option value="All">All Subjects</option>

            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>

          <input
            type="date"
            value={filters.startDate}
            onChange={(e) =>
              dispatch(
                setDateRange({
                  startDate: e.target.value,
                  endDate: filters.endDate,
                })
              )
            }
          />

          <input
            type="date"
            value={filters.endDate}
            onChange={(e) =>
              dispatch(
                setDateRange({
                  startDate: filters.startDate,
                  endDate: e.target.value,
                })
              )
            }
          />
        </div>

        <button
          className="primary-btn"
          onClick={exportCSV}
        >
          Export CSV
        </button>
      </div>

      <div className="panel">
        <h3>Attendance Records</h3>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Name</th>
                <th>Subject</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.studentId}</td>
                  <td>{record.studentName}</td>
                  <td>{record.subject}</td>
                  <td>{record.date}</td>
                  <td>{record.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="panel">
        <h3>Individual Attendance Percentage</h3>

        <label>
          Attendance Warning Threshold: {filters.threshold}%
        </label>

        <input
          type="range"
          min="0"
          max="100"
          value={filters.threshold}
          onChange={(e) =>
            dispatch(setThreshold(e.target.value))
          }
        />

        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Name</th>
              <th>Total Classes</th>
              <th>Attended</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.totalClasses}</td>
                <td>{student.attended}</td>
                <td
                  className={
                    student.totalClasses > 0 &&
                    student.percentage < filters.threshold
                      ? "danger"
                      : "success"
                  }
                >
                  {student.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AttendanceReports;
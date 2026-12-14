import React from 'react';
import { useSelector } from 'react-redux';

export default function Dashboard() {
  const students = useSelector(state => state.students.students);
  const attendance = useSelector(state => state.attendance.records);

  const totalStudents = students.length;
  const totalAttendance = attendance.length;
  const present = attendance.filter(a => a.status !== 'A').length;
  const absent = attendance.filter(a => a.status === 'A').length;

  return (
    <div className="dashboard">
      <h1>Student Attendance Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Students</h3>
          <h2>{totalStudents}</h2>
        </div>

        <div className="card">
          <h3>Total Attendance Records</h3>
          <h2>{totalAttendance}</h2>
        </div>

        <div className="card">
          <h3>Present</h3>
          <h2>{present}</h2>
        </div>

        <div className="card">
          <h3>Absent</h3>
          <h2>{absent}</h2>
        </div>
      </div>
    </div>
  );
}
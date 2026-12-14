import { createSelector } from "@reduxjs/toolkit";

export const selectStudents = (state) =>
  state.students.students;

export const selectAttendance = (state) =>
  state.attendance.records;

export const selectFilters = (state) =>
  state.filters;

// Filter students
export const selectFilteredStudents = createSelector(
  [selectStudents, selectFilters],
  (students, filters) => {
    return students.filter((student) => {
      const searchMatch =
        student.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        student.id.toLowerCase().includes(filters.search.toLowerCase());

      const departmentMatch =
        filters.department === "All" ||
        student.department === filters.department;

      const semesterMatch =
        filters.semester === "All" ||
        student.semester === filters.semester;

      const sectionMatch =
        filters.section === "All" ||
        student.section === filters.section;

      return (
        searchMatch &&
        departmentMatch &&
        semesterMatch &&
        sectionMatch
      );
    });
  }
);

// Calculate attendance percentage
export const selectAttendanceSummary = createSelector(
  [selectStudents, selectAttendance],
  (students, records) => {
    const total = records.length;

    const present = records.filter(
      (r) => r.status === "P"
    ).length;

    const absent = records.filter(
      (r) => r.status === "A"
    ).length;

    const placed = records.filter(
      (r) => r.status === "PL"
    ).length;

    const engagement = records.filter(
      (r) => r.status === "E"
    ).length;

    return {
      totalStudents: students.length,
      totalRecords: total,
      present,
      absent,
      placed,
      engagement,
      percentage:
        total > 0
          ? Math.round(((present + placed + engagement) / total) * 100)
          : 0,
    };
  }
);

// Individual attendance percentage
export const selectStudentAttendance = createSelector(
  [selectStudents, selectAttendance],
  (students, records) => {
    return students.map((student) => {
      const studentRecords = records.filter(
        (r) => r.studentId === student.id
      );

      const total = studentRecords.length;

      const attended = studentRecords.filter(
        (r) => ["P", "PL", "E"].includes(r.status)
      ).length;

      return {
        ...student,
        totalClasses: total,
        attended,
        percentage:
          total > 0
            ? Math.round((attended / total) * 100)
            : 0,
      };
    });
  }
);
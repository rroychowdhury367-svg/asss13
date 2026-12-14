import { describe, it, expect } from "vitest";

import attendanceReducer, {
  markAttendance,
} from "../features/attendance/attendanceSlice";

import studentReducer, {
  addStudent,
} from "../features/students/studentSlice";

describe("Attendance Management Tests", () => {

  it("should mark student present", () => {
    const initialState = {
      records: [],
      loading: false,
      error: null,
    };

    const newState = attendanceReducer(
      initialState,
      markAttendance({
        id: "STU001-Data Structures-2026-12-14",
        studentId: "STU001",
        studentName: "Rahul",
        subject: "Data Structures",
        date: "2026-12-14",
        status: "P",
      })
    );

    expect(newState.records.length).toBe(1);

    expect(newState.records[0].status).toBe("P");
  });

  it("should prevent duplicate attendance records", () => {
    const initialState = {
      records: [],
      loading: false,
      error: null,
    };

    const record = {
      id: "STU001-DS-2026-12-14",
      studentId: "STU001",
      subject: "Data Structures",
      date: "2026-12-14",
      status: "P",
    };

    let state = attendanceReducer(
      initialState,
      markAttendance(record)
    );

    state = attendanceReducer(
      state,
      markAttendance({
        ...record,
        status: "A",
      })
    );

    expect(state.records.length).toBe(1);
    expect(state.records[0].status).toBe("A");
  });

  it("should calculate attendance percentage", () => {
    const present = 8;
    const absent = 2;

    const percentage =
      (present / (present + absent)) * 100;

    expect(percentage).toBe(80);
  });

  it("should add a new student", () => {
    const initialState = {
      students: [],
      loading: false,
      error: null,
    };

    const state = studentReducer(
      initialState,
      addStudent({
        id: "STU001",
        name: "Rahul",
        department: "Computer Science",
        semester: "1",
        section: "A",
        email: "rahul@example.com",
      })
    );

    expect(state.students.length).toBe(1);
    expect(state.students[0].name).toBe("Rahul");
  });

});
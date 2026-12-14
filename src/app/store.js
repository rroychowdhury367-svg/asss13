import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filterReducer from "../features/filters/filterSlice";
import subjectReducer from "../features/subjects/subjectSlice";

const loadState = () => {
  try {
    const savedState = localStorage.getItem("attendanceApp");

    return savedState ? JSON.parse(savedState) : undefined;
  } catch {
    return undefined;
  }
};

// Custom logging middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Action:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

export const store = configureStore({
  reducer: {
    students: studentReducer,
    attendance: attendanceReducer,
    filters: filterReducer,
    subjects: subjectReducer,
  },

  preloadedState: loadState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});

// Save application state
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "attendanceApp",
    JSON.stringify({
      students: state.students,
      attendance: {
        records: state.attendance.records,
      },
      filters: state.filters,
      subjects: state.subjects,
    })
  );
});
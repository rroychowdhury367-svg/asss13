import { createSlice } from "@reduxjs/toolkit";

const subjectSlice = createSlice({
  name: "subjects",

  initialState: {
    subjects: [
      "Data Structures",
      "Database Management System",
      "Operating Systems",
      "Computer Networks",
      "Web Development",
      "Java Programming",
    ],
  },

  reducers: {
    addSubject: (state, action) => {
      const subject = action.payload.trim();

      if (
        subject &&
        !state.subjects.includes(subject)
      ) {
        state.subjects.push(subject);
      }
    },

    deleteSubject: (state, action) => {
      state.subjects = state.subjects.filter(
        (subject) => subject !== action.payload
      );
    },
  },
});

export const {
  addSubject,
  deleteSubject,
} = subjectSlice.actions;

export default subjectSlice.reducer;
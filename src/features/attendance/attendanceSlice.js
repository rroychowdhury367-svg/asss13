import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const saveAttendance = createAsyncThunk(
  "attendance/saveAttendance",
  async (records) => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(records),
      }
    );

    if (!response.ok) {
      throw new Error("Unable to save attendance");
    }

    return await response.json();
  }
);

const attendanceSlice = createSlice({
  name: "attendance",

  initialState: {
    records: [],
    loading: false,
    error: null,
  },

  reducers: {
    markAttendance: (state, action) => {
      const record = action.payload;

      const existing = state.records.find(
        (item) =>
          item.studentId === record.studentId &&
          item.subject === record.subject &&
          item.date === record.date
      );

      if (existing) {
        existing.status = record.status;
      } else {
        state.records.push(record);
      }
    },

    updateAttendance: (state, action) => {
      const index = state.records.findIndex(
        (item) => item.id === action.payload.id
      );

      if (index !== -1) {
        state.records[index] = action.payload;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (item) => item.id !== action.payload
      );
    },

    clearAttendance: (state) => {
      state.records = [];
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(saveAttendance.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(saveAttendance.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(saveAttendance.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
  clearAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;
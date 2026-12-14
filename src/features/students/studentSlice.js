import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch students from API
export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    const data = await response.json();

    return data.map((user, index) => ({
      id: `STU${String(index + 1).padStart(3, "0")}`,
      name: user.name,
      department: "Computer Science",
      semester: "1",
      section: "A",
      email: user.email,
    }));
  }
);

const initialState = {
  students: [
    {
      id: "STU001",
      name: "Rahul Roychowdhury",
      department: "Computer Science",
      semester: "1",
      section: "A",
      email: "rahul@example.com",
    },
    {
      id: "STU002",
      name: "Amit Sharma",
      department: "Computer Science",
      semester: "1",
      section: "A",
      email: "amit@example.com",
    },
    {
      id: "STU003",
      name: "Priya Das",
      department: "Information Technology",
      semester: "2",
      section: "B",
      email: "priya@example.com",
    },
  ],
  loading: false,
  error: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudent: (state, action) => {
      const index = state.students.findIndex(
        (student) => student.id === action.payload.id
      );

      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },

    deleteStudent: (state, action) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;

        if (state.students.length === 0) {
          state.students = action.payload;
        }
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const {
  addStudent,
  updateStudent,
  deleteStudent,
} = studentSlice.actions;

export default studentSlice.reducer;
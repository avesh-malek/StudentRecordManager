import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addStudent, deleteStudent as deleteStudentRequest, getStudents } from "../../services/studentService.js";
import { parseApiError } from "../../utils/parseApiError.js";
import { DEFAULT_LIMIT } from "../../utils/constants.js";

const initialState = {
  students: [],
  loading: false,
  error: null,
  search: "",
  course: "",
  sortBy: "name",
  order: "asc",
  page: 1,
  limit: DEFAULT_LIMIT,
  currentPage: 1,
  totalPages: 0,
  totalStudents: 0,
};

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const response = await getStudents(filters);
      return {
        students: response?.data ?? [],
        meta: {
          currentPage: response?.meta?.currentPage ?? 1,
          totalPages: response?.meta?.totalPages ?? 0,
          totalStudents: response?.meta?.totalStudents ?? 0,
        },
      };
    } catch (error) {
      return rejectWithValue(parseApiError(error));
    }
  }
);

export const createStudent = createAsyncThunk(
  "students/createStudent",
  async (studentData, { rejectWithValue }) => {
    try {
      const response = await addStudent(studentData);
      return response?.data ?? null;
    } catch (error) {
      return rejectWithValue(parseApiError(error));
    }
  }
);

export const deleteStudent = createAsyncThunk(
  "students/deleteStudent",
  async (studentId, { rejectWithValue }) => {
    try {
      const response = await deleteStudentRequest(studentId);
      return response?.message ?? "Student deleted successfully";
    } catch (error) {
      return rejectWithValue(parseApiError(error));
    }
  }
);

const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setCourse(state, action) {
      state.course = action.payload;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setOrder(state, action) {
      state.order = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    setLimit(state, action) {
      state.limit = action.payload;
    },
    clearError(state) {
      state.error = null;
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
        state.students = action.payload.students;
        state.currentPage = action.payload.meta.currentPage;
        state.totalPages = action.payload.meta.totalPages;
        state.totalStudents = action.payload.meta.totalStudents;
        state.page = action.payload.meta.currentPage;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || action.error.message || "Failed to fetch students";
      })
      .addCase(createStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStudent.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(createStudent.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || action.error.message || "Failed to create student";
      })
      .addCase(deleteStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudent.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload?.message || action.error.message || "Failed to delete student";
      });
  },
});

export const {
  setSearch,
  setCourse,
  setSortBy,
  setOrder,
  setPage,
  setLimit,
  clearError,
} = studentsSlice.actions;

export default studentsSlice.reducer;

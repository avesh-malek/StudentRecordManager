import axiosInstance from "./axiosInstance.js";

const buildStudentParams = (filters = {}) => {
  const params = {};

  if (filters.search?.trim()) {
    params.search = filters.search.trim();
  }

  if (filters.course?.trim()) {
    params.course = filters.course.trim();
  }

  if (filters.sortBy) {
    params.sortBy = filters.sortBy;
  }

  if (filters.order) {
    params.order = filters.order;
  }

  if (filters.page) {
    params.page = filters.page;
  }

  if (filters.limit) {
    params.limit = filters.limit;
  }

  return params;
};

export const getStudents = async (filters = {}) => {
  const response = await axiosInstance.get("/students", {
    params: buildStudentParams(filters),
  });

  return response.data;
};

export const addStudent = async (studentData) => {
  const response = await axiosInstance.post("/students", studentData);
  return response.data;
};

export const deleteStudent = async (studentId) => {
  const response = await axiosInstance.delete(`/students/${studentId}`);
  return response.data;
};

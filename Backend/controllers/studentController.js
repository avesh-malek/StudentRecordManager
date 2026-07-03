import Student from "../models/Student.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";

export const addStudent = asyncHandler(async (req, res) => {
  const { rollNumber } = req.body;

  const existingStudent = await Student.findOne({ rollNumber });

  if (existingStudent) {
    throw new ApiError(409, "Roll Number already exists");
  }

  const student = await Student.create(req.body);

  res
    .status(201)
    .json(new ApiResponse(true, "Student added successfully", student));
});

export const getStudents = asyncHandler(async (req, res) => {
  const {
    search,
    course,
    sortBy = "name",
    order = "asc",
    page = 1,
    limit = 5,
  } = req.query;

  const filter = {};

  if (search) {
    filter.name = {
      $regex: search.trim(),
      $options: "i",
    };
  }

  if (course) {
    filter.course = course;
  }

  const sort = {};

  if (sortBy === "rollNumber") {
    sort.rollNumber = order === "desc" ? -1 : 1;
  } else {
    sort.name = order === "desc" ? -1 : 1;
  }

  const currentPage = Math.max(Number(page) || 1, 1);

  const pageLimit = Math.min(Math.max(Number(limit) || 5, 1), 10);

  const skip = (currentPage - 1) * pageLimit;

  const totalStudents = await Student.countDocuments(filter);

  const students = await Student.find(filter)
    .collation({
      locale: "en",
      strength: 2,
    })
    .sort(sort)
    .skip(skip)
    .limit(pageLimit);

  res.status(200).json(
    new ApiResponse(true, "Students fetched successfully", students, {
      currentPage,
      totalPages: Math.ceil(totalStudents / pageLimit),
      totalStudents,
    }),
  );
});

// Delete Student
export const deleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const student = await Student.findById(id);

  if (!student) {
    throw new ApiError(404, "Student not found");
  }

  await student.deleteOne();

  res.status(200).json(new ApiResponse(true, "Student deleted successfully"));
});

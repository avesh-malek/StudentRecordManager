import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    rollNumber: {
      type: Number,
      required: [true, "Roll Number is required"],
      unique: true,
    },
    course: {
      type: String,
      required: [true, "Course is required"],
      trim: true,
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [1, "Age must be greater than 0"],
    },
    standard: {
      type: String,
      required: [true, "Standard is required"],
      trim: true,
    },
    division: {
      type: String,
      required: [true, "Division is required"],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Student = mongoose.model("Student", studentSchema);

export default Student;
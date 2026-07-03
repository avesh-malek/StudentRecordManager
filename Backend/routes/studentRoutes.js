import express from "express";
import {
  addStudent,
  getStudents,
  deleteStudent,
} from "../controllers/studentController.js";
import { validateStudent } from "../middleware/validateStudent.js";

const router = express.Router();

router.get("/", getStudents);
router.post(
    "/",
    validateStudent,
    addStudent
);
router.delete("/:id", deleteStudent);

export default router;
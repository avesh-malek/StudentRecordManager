import { body, validationResult } from "express-validator";
import ApiResponse from "../utils/ApiResponse.js";
export const validateStudent = [
  body("name").trim().notEmpty().withMessage("Name is required"),

  body("rollNumber").isNumeric().withMessage("Roll Number must be numeric"),

  body("course").trim().notEmpty().withMessage("Course is required"),

  body("age").isInt({ min: 1 }).withMessage("Age must be greater than 0"),

  body("standard").trim().notEmpty().withMessage("Standard is required"),

  body("division").trim().notEmpty().withMessage("Division is required"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res
        .status(400)
        .json(new ApiResponse(false, "Validation failed", errors.array()));
    }

    next();
  },
];

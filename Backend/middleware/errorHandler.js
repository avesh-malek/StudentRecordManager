import ApiResponse from "../utils/ApiResponse.js";

const errorHandler = (err, req, res, next) => {
  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid Student ID",
    });
  }
  res
    .status(err.statusCode || 500)
    .json(new ApiResponse(false, err.message || "Internal Server Error"));
};

export default errorHandler;

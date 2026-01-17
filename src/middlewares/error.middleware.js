export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: err.errors[0].message,
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
}

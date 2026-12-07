  const errorHandler = (err,req,res,next) => {
    const statusCode = Number.isInteger(err.statusCode) && err.statusCode >= 400 && err.statusCode < 600
      ? err.statusCode
      : 500;
    console.error("API request failed", {
      method: req.method,
      path: req.originalUrl,
      statusCode,
      error: err.expose ? err.message : (err.code || err.name || "InternalError")
    });

    res.status(statusCode).json({
      message: err.expose ? err.message : "Internal server error",
      success: false
    });
  }

  export default errorHandler
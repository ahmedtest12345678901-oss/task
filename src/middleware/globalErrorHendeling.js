export const globalErrorHandler = (err, req, res, next) => {
    const statusCode = err.cause || 500;

    res.status(statusCode).json({
        message: err.message || "Something went wrong",
        cause: statusCode,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    });
};

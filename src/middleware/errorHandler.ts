import { Request, Response, NextFunction, ErrorRequestHandler } from "express";

const errorHandler: ErrorRequestHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  // 1. Log the error for you (the developer) to see in the console
  console.error("💥 Error caught by global handler:", err.stack);

  const statusCode = err.statusCode || 500;

  // 3. Send a clean, uniform JSON response to the client
  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};

export default errorHandler;

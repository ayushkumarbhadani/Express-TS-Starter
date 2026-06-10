import { NextFunction, Request, Response } from "express";

import { ApiError } from "../errors/api.error";
import { logger } from "../utils/logger";

export const errorHandler = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  logger.error(error);

  return res.status(500).json({
    success: false,
    message: "Internal server error",
  });
};

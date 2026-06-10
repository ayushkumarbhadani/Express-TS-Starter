import { ApiError } from "./api.error";

import { HTTP_STATUS } from "../types/http-status";

export class UnauthorizedError extends ApiError {
  constructor(
    message = "Unauthorized",
  ) {
    super(
      HTTP_STATUS.UNAUTHORIZED,
      message,
    );
  }
}
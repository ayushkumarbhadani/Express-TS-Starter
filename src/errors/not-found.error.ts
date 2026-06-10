import { ApiError } from "./api.error";

import { HTTP_STATUS } from "../types/http-status";

export class NotFoundError extends ApiError {
  constructor(
    message = "Resource not found",
  ) {
    super(
      HTTP_STATUS.NOT_FOUND,
      message,
    );
  }
}
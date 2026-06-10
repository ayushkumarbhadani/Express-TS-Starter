import { ApiError } from "./api.error";

import { HTTP_STATUS } from "../types/http-status";

export class ConflictError extends ApiError {
  constructor(
    message = "Conflict",
  ) {
    super(
      HTTP_STATUS.CONFLICT,
      message,
    );
  }
}
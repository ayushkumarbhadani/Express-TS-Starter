import { ApiError } from "./api.error";

import { HTTP_STATUS } from "../types/http-status";

export class ForbiddenError extends ApiError {
  constructor(
    message = "Forbidden",
  ) {
    super(
      HTTP_STATUS.FORBIDDEN,
      message,
    );
  }
}
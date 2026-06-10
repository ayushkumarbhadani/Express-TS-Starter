import { ApiError } from "./api.error";

import { HTTP_STATUS } from "../types/http-status";

export class BadRequestError extends ApiError {
  constructor(
    message = "Bad request",
  ) {
    super(
      HTTP_STATUS.BAD_REQUEST,
      message,
    );
  }
}
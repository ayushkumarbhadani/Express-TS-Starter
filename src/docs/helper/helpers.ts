import { ZodType } from "zod";
import {
  ErrorResponseSchema,
  PaginatedResponseSchema,
  SuccessResponseSchema,
} from "../../validators/common.validator";

export const swaggerSuccessResponse = (
  schema: ZodType,
  description = "Success",
) => ({
  description,
  content: {
    "application/json": {
      schema: SuccessResponseSchema(schema),
    },
  },
});

export const swaggerPaginatedResponse = (schema: ZodType, description = "Success") => ({
  description,
  content: {
    "application/json": {
      schema: PaginatedResponseSchema(schema),
    },
  },
});

export const swaggerErrorResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: ErrorResponseSchema,
    },
  },
});

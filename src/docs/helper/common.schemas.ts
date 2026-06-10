import { swaggerErrorResponse } from "./helpers";

export const commonResponses = {
  400: swaggerErrorResponse("Bad Request"),
  401: swaggerErrorResponse("Authentication Required"),
  403: swaggerErrorResponse("Forbidden"),
  404: swaggerErrorResponse("Not Found"),
  409: swaggerErrorResponse("Conflict"),
  500: swaggerErrorResponse("Internal Server Error"),
};

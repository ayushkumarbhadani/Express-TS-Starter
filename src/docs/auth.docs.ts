import {
  LoginBodySchema,
  LoginResponseSchema,
  RefreshTokenResponseSchema,
} from "../validators/auth.validator";

import { swaggerSuccessResponse } from "./helper/helpers";

import { registry } from "./helper/schemas";
import { EmptyResponseSchema } from "../validators/common.validator";
import { commonResponses } from "./helper/common.schemas";

registry.registerPath({
  method: "post",
  path: "/api/v1/auth/login",
  tags: ["Auth"],
  summary: "Login user",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: LoginBodySchema,
        },
      },
    },
  },
  responses: {
    200: swaggerSuccessResponse(LoginResponseSchema, "Login successful"),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "post",
  path: "/api/v1/auth/refresh-token",
  tags: ["Auth"],
  summary: "Refresh access token",
  responses: {
    200: swaggerSuccessResponse(RefreshTokenResponseSchema, "Token refreshed"),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "post",
  path: "/api/v1/auth/logout",
  tags: ["Auth"],
  summary: "Logout current session",
  security: [
    {
      bearerAuth: [],
    },
  ],
  responses: {
    200: swaggerSuccessResponse(EmptyResponseSchema, "Logged out successfully"),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "post",
  path: "/api/v1/auth/logout-all",
  tags: ["Auth"],
  summary: "Logout all active sessions",
  security: [
    {
      bearerAuth: [],
    },
  ],
  responses: {
    200: swaggerSuccessResponse(
      EmptyResponseSchema,
      "Logged out from all devices",
    ),
    ...commonResponses,
  },
});

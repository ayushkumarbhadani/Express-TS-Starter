import { registry } from "./helper/schemas";

import { RegisterUserBodySchema } from "../validators/auth.validator";

import {
  UpdateProfileBodySchema,
  ChangePasswordBodySchema,
  BlockUserBodySchema,
  UpdateRoleBodySchema,
  UserResponseSchema,
  GetMeResponseSchema,
  GetUsersResponseSchema,
  UserListQuerySchema,
} from "../validators/user.validator";
import { swaggerPaginatedResponse, swaggerSuccessResponse } from "./helper/helpers";
import { EmptyResponseSchema, IdParamSchema } from "../validators/common.validator";
import { commonResponses } from "./helper/common.schemas";

registry.registerPath({
  method: "post",
  path: "/api/v1/users",
  tags: ["Users"],
  summary: "Register a new user",
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: RegisterUserBodySchema,
        },
      },
    },
  },
  responses: {
    201: swaggerSuccessResponse(
      UserResponseSchema,
      "User registered successfully",
    ),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "get",
  path: "/api/v1/users/me",
  tags: ["Users"],
  summary: "Get current user profile",
  security: [
    {
      bearerAuth: [],
    },
  ],
  responses: {
    ...commonResponses,
    200: swaggerSuccessResponse(GetMeResponseSchema),
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/v1/users/me",
  tags: ["Users"],
  summary: "Update current user profile",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: UpdateProfileBodySchema,
        },
      },
    },
  },
  responses: {
    200: swaggerSuccessResponse(
      UserResponseSchema,
      "Profile updated successfully",
    ),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/v1/users/me/password",
  tags: ["Users"],
  summary: "Change current user password",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    body: {
      required: true,
      content: {
        "application/json": {
          schema: ChangePasswordBodySchema,
        },
      },
    },
  },
  responses: {
    200: swaggerSuccessResponse(
      EmptyResponseSchema,
      "Password updated successfully",
    ),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "get",
  path: "/api/v1/users",
  tags: ["Users"],
  summary: "Get all users",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    query: UserListQuerySchema,
  },
  responses: {
    200: swaggerPaginatedResponse(GetUsersResponseSchema),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "get",
  path: "/api/v1/users/{id}",
  tags: ["Users"],
  summary: "Get user by id",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    params: IdParamSchema,
  },
  responses: {
    200: swaggerSuccessResponse(UserResponseSchema),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/v1/users/{id}/block",
  tags: ["Users"],
  summary: "Block or unblock user",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    params: IdParamSchema,
    body: {
      required: true,
      content: {
        "application/json": {
          schema: BlockUserBodySchema,
        },
      },
    },
  },
  responses: {
    200: swaggerSuccessResponse(UserResponseSchema, "User status updated"),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "patch",
  path: "/api/v1/users/{id}/role",
  tags: ["Users"],
  summary: "Update user role",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    params: IdParamSchema,
    body: {
      required: true,
      content: {
        "application/json": {
          schema: UpdateRoleBodySchema,
        },
      },
    },
  },
  responses: {
    200: swaggerSuccessResponse(UserResponseSchema, "Role updated"),
    ...commonResponses,
  },
});

registry.registerPath({
  method: "delete",
  path: "/api/v1/users/{id}",
  tags: ["Users"],
  summary: "Delete user",
  security: [
    {
      bearerAuth: [],
    },
  ],
  request: {
    params: IdParamSchema,
  },
  responses: {
    200: swaggerSuccessResponse(EmptyResponseSchema, "User deleted"),
    ...commonResponses,
  },
});

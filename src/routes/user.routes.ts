import { Router } from "express";

import { userController } from "../controllers/user.controller";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/authorize.middleware";
import { validate } from "../middleware/validate.middleware";

import { UserRole } from "../types/user.types";

import { registerSchema } from "../validators/auth.validator";

import {
  updateProfileSchema,
  changePasswordSchema,
  blockUserSchema,
  updateRoleSchema,
  GetMeResponseSchema,
  UserResponseSchema,
  GetUsersResponseSchema,
  UserListQuerySchema,
} from "../validators/user.validator";

import { respond } from "../hof/respond";
import { EmptyResponseSchema, IdParamSchema } from "../validators/common.validator";
import { HTTP_STATUS } from "../types/http-status";

const router = Router();

router.post(
  "/",
  validate(registerSchema),
  respond(UserResponseSchema, userController.register, {
    statusCode: HTTP_STATUS.CREATED,
    message: "User registered successfully",
  }),
);

router.get(
  "/me",
  authenticate,
  respond(GetMeResponseSchema, userController.getMe),
);

router.patch(
  "/me",
  authenticate,
  validate(updateProfileSchema),
  respond(UserResponseSchema, userController.updateMe, {
    message: "Profile updated successfully",
  }),
);

router.patch(
  "/me/password",
  authenticate,
  validate(changePasswordSchema),
  respond(EmptyResponseSchema, userController.changePassword, {
    message: "Password updated successfully",
  }),
);

router.get(
  "/",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(UserListQuerySchema, "query"),
  respond(GetUsersResponseSchema, userController.getUsers),
);

router.get(
  "/:id",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(IdParamSchema, "params"),
  respond(UserResponseSchema, userController.getUserById),
);

router.patch(
  "/:id/block",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(blockUserSchema),
  validate(IdParamSchema, "params"),
  respond(UserResponseSchema, userController.updateBlockedStatus, {
    message: "User status updated",
  }),
);

router.patch(
  "/:id/role",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(updateRoleSchema),
  validate(IdParamSchema, "params"),
  respond(UserResponseSchema, userController.updateRole, {
    message: "Role updated",
  }),
);

router.delete(
  "/:id",
  authenticate,
  authorize(UserRole.ADMIN),
  validate(IdParamSchema, "params"),
  respond(EmptyResponseSchema, userController.deleteUser, {
    message: "User deleted",
  }),
);

export default router;

import { Router } from "express";
import { validate } from "../middleware/validate.middleware";
import { authenticate } from "../middleware/auth.middleware";

import { LoginResponseSchema, loginSchema, RefreshTokenResponseSchema } from "../validators/auth.validator";
import { EmptyResponseSchema } from "../validators/common.validator";

import { authController } from "../controllers/auth.controller";
import { respond } from "../hof/respond";
import { authLimiter } from "../middleware/rate-limit.middleware";

const router = Router();

router.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  respond(LoginResponseSchema, authController.login),
);

router.post(
  "/refresh-token",
  authLimiter,
  respond(RefreshTokenResponseSchema, authController.refreshToken),
);

router.post(
  "/me/logout",
  authenticate,
  respond(EmptyResponseSchema, authController.logout, {
    message: "Logged out successfully",
  }),
);

router.post(
  "/me/logout-all",
  authenticate,
  respond(EmptyResponseSchema, authController.logoutAll, {
    message: "Logged out from all devices",
  }),
);

export default router;

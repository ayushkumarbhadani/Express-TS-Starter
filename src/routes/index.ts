import { Router } from "express";

import userRoutes from "./user.routes";
import authRoutes from "./auth.routes";
import healthRoutes from "./health.routes";

const router = Router();
const v1Router = Router();

v1Router.use("/auth", authRoutes);
v1Router.use("/users", userRoutes);

router.use("/api/v1", v1Router);

router.use("/health", healthRoutes);

export default router;

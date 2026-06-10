import { NextFunction, Request, Response } from "express";
import { UserRole } from "../types/user.types";
import { ForbiddenError } from "../errors";

export const authorize =
  (...roles: UserRole[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!roles.includes(req.user.role)) {
      throw new ForbiddenError("Forbidden");
    }

    next();
  };

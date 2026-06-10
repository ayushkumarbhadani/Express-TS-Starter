import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../utils/jwt";
import { userRepository } from "../repositories/user.repository";
import { ForbiddenError, UnauthorizedError } from "../errors";

export const authenticate = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    throw new UnauthorizedError("Authentication required");
  }

  const token = authorization.split(" ")[1];

  let payload;

  try {
    payload = verifyAccessToken(token);
  } catch {
    throw new UnauthorizedError("Invalid token");
  }

  const user = await userRepository.findById(payload.sub);

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  if (user.isBlocked) {
    throw new ForbiddenError("User is blocked");
  }

  req.user = {
    id: user.id,
    role: user.role,
  };

  next();
};

import { userRepository } from "../repositories/user.repository";
import { comparePassword } from "../utils/password";
import { ForbiddenError, UnauthorizedError } from "../errors";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt";

const login = async (email: string, password: string) => {
  const user = await userRepository.findByEmailWithPassword(email);

  if (!user) {
    throw new UnauthorizedError("Invalid email or password");
  }

  const isPasswordValid = await comparePassword(password, user.password);

  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid email or password");
  }

  if (user.isBlocked) {
    throw new ForbiddenError("User is blocked");
  }

  const accessToken = generateAccessToken({
    sub: user.id,
    role: user.role,
  });

  const refreshToken = generateRefreshToken({
    sub: user.id,
  });

  await userRepository.addSession(user.id, refreshToken);

  return {
    accessToken,
    refreshToken,
  };
};

const refreshToken = async (refreshTokenValue: string) => {
  let payload;

  try {
    payload = verifyRefreshToken(refreshTokenValue);
  } catch {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const user = await userRepository.findByRefreshToken(refreshTokenValue);

  if (!user) {
    throw new UnauthorizedError("Refresh token not found");
  }

  if (user.id !== payload.sub) {
    throw new UnauthorizedError("Invalid refresh token");
  }

  if (user.isBlocked) {
    throw new ForbiddenError("User is blocked");
  }

  await userRepository.removeSession(user.id, refreshTokenValue);

  const newRefreshToken = generateRefreshToken({
    sub: payload.sub,
  });

  await userRepository.addSession(user.id, newRefreshToken);

  const accessToken = generateAccessToken({
    sub: user.id,
    role: user.role,
  });

  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
};

const logout = async (userId: string, refreshToken: string) => {
  await userRepository.removeSession(userId, refreshToken);
};

const logoutAll = async (userId: string) => {
  await userRepository.removeAllSessions(userId);
};

export const authService = {
  login,
  refreshToken,
  logout,
  logoutAll,
};

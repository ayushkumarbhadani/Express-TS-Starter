import { env } from "../config/env";

export const REFRESH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: env.environment === "production",
  sameSite: env.environment === "production" ? "none" : "lax",
  maxAge: 30 * 24 * 60 * 60 * 1000,
} as const;

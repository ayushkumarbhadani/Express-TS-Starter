import { z } from "../docs/helper/openapi";

export const RegisterUserBodySchema = z
  .object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    password: z.string(),
  })
  .openapi("RegisterUserRequest");

export const registerSchema = RegisterUserBodySchema;

export const LoginBodySchema = z
  .object({
    email: z.email(),
    password: z.string().min(1),
  })
  .openapi("LoginRequest");

export const loginSchema = LoginBodySchema;

// Response Schemas
export const LoginResponseSchema = z
  .object({
    accessToken: z.string(),
  })
  .openapi("LoginResponse");

export const RefreshTokenResponseSchema = LoginResponseSchema.openapi(
  "RefreshTokenResponse",
);

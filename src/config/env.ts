import { z } from "zod";
import type { StringValue } from "ms";
import dotenv from "dotenv";

dotenv.config();

const EnvSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().default(3000),
  MONGO_URI: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(1),
  JWT_ACCESS_EXPIRES_IN: z.string().default("5m"),
  JWT_REFRESH_SECRET: z.string().min(1),
  JWT_REFRESH_EXPIRES_IN: z.string().default("30d"),
  CORS_ORIGINS: z.string().transform((value) =>
    value
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables");

  console.error(z.treeifyError(parsed.error));

  process.exit(1);
}

export const env = {
  environment: parsed.data.NODE_ENV,
  port: parsed.data.PORT,
  mongoUri: parsed.data.MONGO_URI,
  jwtAccessSecret: parsed.data.JWT_ACCESS_SECRET,
  jwtAccessSecretExpiresIn: parsed.data.JWT_ACCESS_EXPIRES_IN as StringValue,
  jwtRefreshSecret: parsed.data.JWT_REFRESH_SECRET,
  jwtRefreshSecretExpiresIn: parsed.data.JWT_REFRESH_EXPIRES_IN as StringValue,
  corsOrigins: parsed.data.CORS_ORIGINS,
} as const;

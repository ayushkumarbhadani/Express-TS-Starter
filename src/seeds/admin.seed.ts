import dotenv from "dotenv";
import { logger } from "../utils/logger";
import { UserRole } from "../types/user.types";
import { userRepository } from "../repositories/user.repository";
import { hashPassword } from "../utils/password";

dotenv.config();

export const seedAdmin = async () => {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();

  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL and ADMIN_PASSWORD are required",
    );
  }

  const existingAdmin = await userRepository.findByEmail(email);

  if (existingAdmin) {
    return;
  }

  await userRepository.create({
    firstName: process.env.ADMIN_FIRST_NAME ?? "Admin",
    lastName: process.env.ADMIN_LAST_NAME ?? "User",
    email,
    password: await hashPassword(password),
    role: UserRole.ADMIN,
  });

  logger.info("Admin user seeded");
};

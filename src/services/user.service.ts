import { userRepository } from "../repositories/user.repository";

import { comparePassword, hashPassword } from "../utils/password";

import { UserRole } from "../types/user.types";
import { UserListQuery } from "../types/user.types";
import { BadRequestError, ConflictError, NotFoundError } from "../errors";

const register = async (
  firstName: string,
  lastName: string,
  email: string,
  password: string,
) => {
  const existingUser = await userRepository.findByEmail(email);

  if (existingUser) {
    throw new ConflictError("Email already exists");
  }

  const hashedPassword = await hashPassword(password);

  const user = await userRepository.create({
    firstName,
    lastName,

    email: email.toLowerCase(),

    password: hashedPassword,

    role: UserRole.USER,
  });

  return user;
};

const getMe = async (userId: string) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const updateMe = async (
  userId: string,
  data: {
    firstName?: string;
    lastName?: string;
  },
) => {
  const user = await userRepository.updateProfile(userId, data);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const changePassword = async (
  userId: string,
  currentPassword: string,
  newPassword: string,
) => {
  const user = await userRepository.findByIdWithPassword(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  const isPasswordCorrect = await comparePassword(
    currentPassword,
    user.password,
  );

  if (!isPasswordCorrect) {
    throw new BadRequestError("Current password is incorrect");
  }

  const hashedPassword = await hashPassword(newPassword);

  await userRepository.updateById(userId, {
    password: hashedPassword,
  });
};

const getUsers = async ({
  page,
  limit,
  search,
  sortBy,
  sortOrder,
}: UserListQuery) => {
  return userRepository.findAll({
    page,
    limit,
    search,
    sortBy,
    sortOrder,
  });
};

const getUserById = async (userId: string) => {
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const updateBlockedStatus = async (userId: string, isBlocked: boolean) => {
  const user = await userRepository.updateById(userId, {
    isBlocked,
    sessions: [],
  });

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const updateRole = async (userId: string, role: UserRole) => {
  const user = await userRepository.updateRole(userId, role);

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
};

const deleteUser = async (userId: string) => {
  const user = await userRepository.deleteById(userId);

  if (!user) {
    throw new NotFoundError("User not found");
  }
};

export const userService = {
  register,

  getMe,
  updateMe,
  changePassword,

  getUsers,
  getUserById,

  updateBlockedStatus,
  updateRole,

  deleteUser,
};

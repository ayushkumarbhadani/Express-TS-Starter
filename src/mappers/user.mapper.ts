import { UserDocument } from "../models/User";
import { UserResponse } from "../validators/user.validator";

export const toUserResponse = (user: UserDocument): UserResponse => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  role: user.role,
  isBlocked: user.isBlocked,
  createdAt: user.createdAt.toISOString(),
  updatedAt: user.updatedAt.toISOString(),
});

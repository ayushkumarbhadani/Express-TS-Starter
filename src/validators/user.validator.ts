import { z } from "../docs/helper/openapi";
import { UserRole } from "../types/user.types";
import { ListQuerySchema } from "./common.validator";

export const UpdateProfileBodySchema = z
  .object({
    firstName: z.string().trim().min(2).max(50).optional(),
    lastName: z.string().trim().min(2).max(50).optional(),
  })
  .openapi("UpdateProfileRequest");

export const updateProfileSchema = UpdateProfileBodySchema;

export const ChangePasswordBodySchema = z
  .object({
    currentPassword: z.string(),
    newPassword: z.string().min(8),
  })
  .openapi("ChangePasswordRequest");

export const changePasswordSchema = ChangePasswordBodySchema;

export const BlockUserBodySchema = z
  .object({
    isBlocked: z.boolean(),
  })
  .openapi("BlockUserRequest");

export const blockUserSchema = BlockUserBodySchema;

export const UpdateRoleBodySchema = z
  .object({
    role: z.enum(UserRole),
  })
  .openapi("UpdateRoleRequest");

export const updateRoleSchema = UpdateRoleBodySchema;

// Response
export const UserResponseSchema = z
  .object({
    id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    role: z.enum(UserRole),
    isBlocked: z.boolean(),
    createdAt: z.string(),
    updatedAt: z.string(),
  })
  .openapi("UserResponse");

export type UserResponse = z.infer<typeof UserResponseSchema>;

export const GetMeResponseSchema = z
  .object({
    id: z.string(),
    firstName: z.string(),
    lastName: z.string(),
    email: z.email(),
    role: z.enum(UserRole),
    isBlocked: z.boolean(),
  })
  .openapi("GetMeResponse");

export const GetUsersResponseSchema = z
  .array(UserResponseSchema)
  .openapi("GetUsersResponse");

export const UserSortFieldSchema = z.enum([
  "firstName",
  "lastName",
  "email",
  "role",
  "createdAt",
]);

export const UserListQuerySchema = ListQuerySchema.extend({
  sortBy: UserSortFieldSchema.default("createdAt"),

  sortOrder: z.enum(["asc", "desc"]).default("desc"),
  role: z.enum(UserRole).optional(),

  isBlocked: z.coerce.boolean().optional(),
});

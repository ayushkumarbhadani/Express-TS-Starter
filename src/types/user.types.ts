import { ListQuery, SortOrder } from "./common.types";

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}

export type UserSortField =
  | "firstName"
  | "lastName"
  | "email"
  | "role"
  | "createdAt";

export interface UserListQuery extends ListQuery {
  sortBy: UserSortField;
  sortOrder: SortOrder;
  role?: UserRole;
  isBlocked?: boolean;
}
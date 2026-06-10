import { QueryFilter, SortOrder } from "mongoose";

import { IUser, User } from "../models/User";
import { UserRole } from "../types/user.types";
import { UserListQuery } from "../types/user.types";
import { BaseRepository } from "./base.repository";

class UserRepository extends BaseRepository<IUser> {
  constructor() {
    super(User);
  }

  findByEmail(email: string) {
    return this.findOne({
      email: email.toLowerCase(),
    });
  }

  findByEmailWithPassword(email: string) {
    return this.findOne({
      email: email.toLowerCase(),
    }).select("+password");
  }

  findByIdWithSessions(id: string) {
    return this.model.findById(id).select("+sessions");
  }

  async findAll({
    page,
    limit,
    search,
    sortBy,
    sortOrder,
    role,
    isBlocked,
  }: UserListQuery) {
    const filter: QueryFilter<IUser> = {};
    if (search) {
      filter.$or = [
        {
          firstName: {
            $regex: search,
            $options: "i",
          },
        },

        {
          lastName: {
            $regex: search,
            $options: "i",
          },
        },

        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (role) {
      filter.role = role;
    }

    if (typeof isBlocked === "boolean") {
      filter.isBlocked = isBlocked;
    }

    return this.paginate({
      filter,
      page,
      limit,
      sort: {
        [sortBy]: sortOrder === "asc" ? 1 : -1,
      },
    });
  }

  updateProfile(
    userId: string,
    data: {
      firstName?: string;
      lastName?: string;
    },
  ) {
    return this.model.findByIdAndUpdate(userId, data, {
      new: true,
      runValidators: true,
    });
  }

  updateRole(id: string, role: UserRole) {
    return this.model.findByIdAndUpdate(id, { role }, { new: true });
  }

  updateBlockedStatus(id: string, isBlocked: boolean) {
    return this.model.findByIdAndUpdate(id, { isBlocked }, { new: true });
  }

  addSession(userId: string, refreshToken: string) {
    return this.model
      .findByIdAndUpdate(
        userId,
        {
          $push: {
            sessions: {
              refreshToken,
              createdAt: new Date(),
            },
          },
        },
        {
          new: true,
        },
      )
      .select("+sessions");
  }

  removeSession(userId: string, refreshToken: string) {
    return this.model
      .findByIdAndUpdate(
        userId,
        {
          $pull: {
            sessions: {
              refreshToken,
            },
          },
        },
        {
          new: true,
        },
      )
      .select("+sessions");
  }

  removeAllSessions(userId: string) {
    return this.model
      .findByIdAndUpdate(
        userId,
        {
          sessions: [],
        },
        {
          new: true,
        },
      )
      .select("+sessions");
  }

  findByRefreshToken(refreshToken: string) {
    return this.findOne({
      "sessions.refreshToken": refreshToken,
    }).select("+sessions");
  }

  findByIdWithPassword(id: string) {
    return this.model.findById(id).select("+password");
  }
}

export const userRepository = new UserRepository();

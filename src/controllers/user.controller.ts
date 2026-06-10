import { Request, Response } from "express";

import { userService } from "../services/user.service";
import { toUserResponse } from "../mappers/user.mapper";
import { UserListQuery, UserSortField } from "../types/user.types";

class UserController {
  register = async (req: Request, _res: Response) => {
    const { firstName, lastName, email, password } = req.body;

    const user = await userService.register(
      firstName,
      lastName,
      email,
      password,
    );
    return toUserResponse(user);
  };

  getMe = async (req: Request, _res: Response) => {
    const user = await userService.getMe(req.user.id);
    return toUserResponse(user);
  };

  updateMe = async (req: Request, _res: Response) => {
    const user = await userService.updateMe(req.user.id, req.body);
    return toUserResponse(user);
  };

  changePassword = async (req: Request, _res: Response) => {
    const { currentPassword, newPassword } = req.body;

    await userService.changePassword(req.user.id, currentPassword, newPassword);

    return null;
  };

  getUsers = async (req: Request, _res: Response) => {
    const { page, limit, search, sortBy, sortOrder } =
      req.validated?.query as unknown as UserListQuery;

    const { data, total } = await userService.getUsers({
      page,
      limit,
      search,
      sortBy: sortBy,
      sortOrder,
    });

    return {
      data: data.map(toUserResponse),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  };

  getUserById = async (req: Request, _res: Response) => {
    const user = await userService.getUserById(req.params.id as string);
    return toUserResponse(user);
  };

  updateBlockedStatus = async (req: Request, _res: Response) => {
    const user = await userService.updateBlockedStatus(
      req.params.id as string,
      req.body.isBlocked,
    );
    return toUserResponse(user);
  };

  updateRole = async (req: Request, _res: Response) => {
    const user = await userService.updateRole(
      req.params.id as string,
      req.body.role,
    );
    return toUserResponse(user);
  };

  deleteUser = async (req: Request, _res: Response) => {
    await userService.deleteUser(req.params.id as string);

    return null;
  };
}

export const userController = new UserController();

import { Request, Response } from "express";

import { authService } from "../services/auth.service";
import { REFRESH_COOKIE_OPTIONS } from "../constants/cookies";

class AuthController {
  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const { accessToken, refreshToken } = await authService.login(
      email,
      password,
    );

    res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);

    return {
      accessToken,
    };
  };

  refreshToken = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken;

    const result = await authService.refreshToken(refreshToken);

    res.cookie("refreshToken", refreshToken, REFRESH_COOKIE_OPTIONS);

    return {
      accessToken: result.accessToken,
    };
  };

  logout = async (req: Request, res: Response) => {
    const refreshToken = req.cookies.refreshToken;

    await authService.logout(req.user.id, refreshToken);

    res.clearCookie("refreshToken");

    return null;
  };

  logoutAll = async (req: Request, res: Response) => {
    await authService.logoutAll(req.user.id);

    res.clearCookie("refreshToken");

    return null;
  };
}

export const authController = new AuthController();

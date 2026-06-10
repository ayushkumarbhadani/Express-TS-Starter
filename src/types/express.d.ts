import { UserRole } from "./user.types";

declare global {
  namespace Express {
    interface Request {
      user: {
        id: string;
        role: UserRole;
      };

      validated?: {
        body?: unknown;
        query?: unknown;
        params?: unknown;
      };
  
    }
  }
}

export {};

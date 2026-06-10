import { Request, Response, NextFunction } from "express";
import { ZodType } from "zod";
import { HTTP_STATUS } from "../types/http-status";
import { PaginationSchema } from "../validators/common.validator";
import { PaginatedResult } from "../types/pagination.types";

export const respond =
  <T>(
    schema: ZodType<T>,
    handler: (req: Request, res: Response) => Promise<T | PaginatedResult<T>>,
    options?: {
      statusCode?: number;
      message?: string;
    },
  ) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await handler(req, res);

      if (result && typeof result === "object" && "pagination" in result) {
        const paginated = result as PaginatedResult<T>;
        
        return res.status(options?.statusCode ?? 200).json({
          success: true,
          message: options?.message ?? "Success",
          data: schema.parse(paginated.data),
          pagination: PaginationSchema.parse(paginated.pagination),
        });
      }
      const data = schema.parse(result);

      res.status(options?.statusCode ?? HTTP_STATUS.OK).json({
        success: true,
        message: options?.message ?? "Success",
        data,
      });
    } catch (error) {
      next(error);
    }
  };

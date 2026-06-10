import { NextFunction, Request, Response } from "express";

import { ZodError } from "zod";
import { z } from "../docs/helper/openapi";
import { BadRequestError } from "../errors";
import { logger } from "../utils/logger";

export const validate =
  (schema: z.ZodType, source: "body" | "query" | "params" = "body") =>
  (req: Request, _res: Response, next: NextFunction) => {
    try {
      const result = schema.parse(req[source]);
      req.validated ??= {};
      req.validated[source] = result;

      next();
    } catch (error) {
      if (error instanceof ZodError) {
        logger.error(
          z.treeifyError(error),
          "Response validation failed",
        );
        throw new BadRequestError(
          error.issues[0]?.message || "Validation failed",
        );
      }

      next(error);
    }
  };

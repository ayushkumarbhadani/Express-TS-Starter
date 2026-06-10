import pinoHttp from "pino-http";

import { logger } from "../utils/logger";

export const httpLogger =
  pinoHttp({
    logger,

    serializers: {
      req() {
        return undefined;
      },

      res() {
        return undefined;
      },
    },

    autoLogging: {
      ignore: (req) =>
        req.url === "/health" ||
        (req.url?.startsWith("/docs") ?? false),
    },

    customSuccessMessage: (req, res) =>
      `${req.id} ${req.method} ${req.headers["x-forwarded-for"]} ${req.socket.remoteAddress} ${req.url} ${res.statusCode}`,

    customErrorMessage: (req, res, error) =>
      `${req.id} ${req.method} ${req.headers["x-forwarded-for"]} ${req.socket.remoteAddress} ${req.url} ${res.statusCode} - ${error.message}`,
  });
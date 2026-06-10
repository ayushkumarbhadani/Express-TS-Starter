import helmet from "helmet";
import express from "express";
import routes  from "./routes";
import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "./middleware/cors.middleware";
import { setupSwagger } from "./docs/helper/swagger";
import { httpLogger } from "./middleware/logger.middleware";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.set("trust proxy", true);

app.use(httpLogger);

app.use(helmet());

app.use(compression());

app.use(express.json());

app.use(cookieParser());

setupSwagger(app);

app.use(cors);

app.use(routes);

app.get("/", (_req, res) => {
  res.json({
    message: "Server running",
  });
});

app.use(errorHandler);

export default app;

import "../index";

import { Express } from "express";
import swaggerUi from "swagger-ui-express";

import { OpenApiGeneratorV3 } from "@asteasolutions/zod-to-openapi";

import { registry } from "./schemas";

const generator = new OpenApiGeneratorV3(registry.definitions);

const document = generator.generateDocument({
  openapi: "3.0.0",

  info: {
    title: "Express TS Starter",
    version: "1.0.0",
    description: "API documentation",
  },

  servers: [
    {
      url: "http://localhost:3000",
      description: "Development Server",
    },
  ],
});

export const setupSwagger = (app: Express) => {
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(document));

  app.get("/docs.json", (_req, res) => {
    res.json(document);
  });
};

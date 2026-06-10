import { registry } from "./helper/schemas";
import { commonResponses } from "./helper/common.schemas";
import { z } from "../docs/helper/openapi";

registry.registerPath({
  method: "get",
  path: "/health",
  tags: ["Health"],
  summary: "Health check",
  responses: {
    ...commonResponses,
    200: {
      description: "Service is healthy",
      content: {
        "application/json": {
          schema: z.object({
            status: z.literal("ok"),
          }),
        },
      },
    },
  },
});

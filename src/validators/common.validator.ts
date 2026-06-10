import { z } from "../docs/helper/openapi";

export const ErrorResponseSchema = z
  .object({
    success: z.literal(false),
    message: z.string(),
  })
  .openapi("ErrorResponse");

export const SuccessResponseSchema = <T extends z.ZodType>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    message: z.string(),
    data: dataSchema,
  });

export const EmptyResponseSchema = z.null().openapi("EmptyResponse");

export const PaginationSchema = z
  .object({
    page: z.int().positive(),
    limit: z.int().positive(),
    total: z.int().nonnegative(),
    totalPages: z.int().nonnegative(),
  })
  .openapi("Pagination", {
    example: {
      page: 1,
      limit: 20,
      total: 150,
      totalPages: 8,
    },
  });

export const PaginatedResponseSchema = <T extends z.ZodType>(itemSchema: T) =>
  z.object({
    success: z.literal(true),
    message: z.string(),
    data: itemSchema,
    pagination: PaginationSchema,
  });

export const UserSortFieldSchema = z.enum([
  "firstName",
  "lastName",
  "email",
  "role",
  "createdAt",
]);

export const ListQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  sortBy: UserSortFieldSchema.default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export const IdParamSchema = z.object({
  id: z.string().openapi({
    example: "6850e3a2f42b2c0012345678",
  }),
});

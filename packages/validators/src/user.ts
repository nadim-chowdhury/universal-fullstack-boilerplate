import { z } from "zod";

// ============================================
// User Schemas
// Used by: NestJS DTOs & Next.js Forms
// ============================================

/**
 * Role Enum
 */
export const RoleEnum = z.enum(["ADMIN", "USER", "GUEST"]);
export type Role = z.infer<typeof RoleEnum>;

/**
 * User Base Schema
 */
export const userBaseSchema = z.object({
  id: z.string().cuid(),
  email: z.string().email(),
  name: z.string().nullable(),
  image: z.string().url().nullable(),
  role: RoleEnum,
  emailVerified: z.date().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof userBaseSchema>;

/**
 * User Profile (Public - excludes sensitive data)
 */
export const userProfileSchema = userBaseSchema.omit({
  emailVerified: true,
  createdAt: true,
  updatedAt: true,
});

export type UserProfile = z.infer<typeof userProfileSchema>;

/**
 * Update User Schema
 */
export const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long")
    .optional(),
  image: z.string().url("Invalid image URL").optional().nullable(),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;

/**
 * Create User Schema (Admin)
 */
export const createUserSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email address"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters"),
  role: RoleEnum.optional().default("USER"),
});

export type CreateUserInput = z.infer<typeof createUserSchema>;

/**
 * Update User Role Schema (Admin)
 */
export const updateUserRoleSchema = z.object({
  role: RoleEnum,
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;

/**
 * User Query Params Schema
 */
export const userQuerySchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(10),
  search: z.string().optional(),
  role: RoleEnum.optional(),
  sortBy: z.enum(["createdAt", "name", "email"]).default("createdAt"),
  sortOrder: z.enum(["asc", "desc"]).default("desc"),
});

export type UserQueryInput = z.infer<typeof userQuerySchema>;

/**
 * Paginated Response Schema
 */
export const paginatedResponseSchema = <T extends z.ZodTypeAny>(
  itemSchema: T,
) =>
  z.object({
    data: z.array(itemSchema),
    meta: z.object({
      total: z.number(),
      page: z.number(),
      limit: z.number(),
      totalPages: z.number(),
      hasNextPage: z.boolean(),
      hasPrevPage: z.boolean(),
    }),
  });

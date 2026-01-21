// ============================================
// @repo/validators
// Shared Zod Validation Schemas
// ============================================

// Auth Schemas
export {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  refreshTokenSchema,
  type LoginInput,
  type RegisterInput,
  type ForgotPasswordInput,
  type ResetPasswordInput,
  type ChangePasswordInput,
  type RefreshTokenInput,
} from "./auth";

// User Schemas
export {
  RoleEnum,
  userBaseSchema,
  userProfileSchema,
  updateUserSchema,
  createUserSchema,
  updateUserRoleSchema,
  userQuerySchema,
  paginatedResponseSchema,
  type Role,
  type User,
  type UserProfile,
  type UpdateUserInput,
  type CreateUserInput,
  type UpdateUserRoleInput,
  type UserQueryInput,
} from "./user";

// Re-export zod for convenience
export { z } from "zod";

// ============================================
// Roles Decorator
// Define required roles for routes
// ============================================

import { SetMetadata } from "@nestjs/common";
import { Role } from "@repo/validators";

export const ROLES_KEY = "roles";
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);

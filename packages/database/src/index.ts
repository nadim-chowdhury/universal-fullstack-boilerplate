// ============================================
// Prisma Client Singleton
// ============================================

import { PrismaClient } from "@prisma/client";

// Declare global type for prisma in development
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

/**
 * Prisma Client Singleton
 * Prevents multiple instances in development due to hot-reloading
 */
export const prisma =
  globalThis.prisma ??
  new PrismaClient({
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalThis.prisma = prisma;
}

// Export Prisma types
export * from "@prisma/client";
export { Prisma } from "@prisma/client";

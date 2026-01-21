"use client";

// ============================================
// Protected Route HOC
// ============================================

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/store";
import {
  selectIsAuthenticated,
  selectIsLoading,
} from "@/lib/store/slices/authSlice";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRoles?: Array<"ADMIN" | "USER" | "GUEST">;
}

export function ProtectedRoute({
  children,
  requiredRoles,
}: ProtectedRouteProps) {
  const router = useRouter();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectIsLoading);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/login");
    } else if (
      !isLoading &&
      isAuthenticated &&
      requiredRoles &&
      user &&
      !requiredRoles.includes(user.role)
    ) {
      router.push("/unauthorized");
    }
  }, [isAuthenticated, isLoading, requiredRoles, user, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary)] border-t-transparent" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (requiredRoles && user && !requiredRoles.includes(user.role)) {
    return null;
  }

  return <>{children}</>;
}

// Admin Route - shorthand for admin-only access
export function AdminRoute({ children }: { children: React.ReactNode }) {
  return <ProtectedRoute requiredRoles={["ADMIN"]}>{children}</ProtectedRoute>;
}

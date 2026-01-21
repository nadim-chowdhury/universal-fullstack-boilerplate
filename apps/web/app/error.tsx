"use client";

// ============================================
// Error Boundary
// ============================================

import { useEffect } from "react";
import { motion } from "framer-motion";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="mb-8">
          <svg
            className="mx-auto h-24 w-24 text-[var(--color-destructive)]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h1 className="mb-4 text-3xl font-bold text-[var(--color-foreground)]">
          Something went wrong!
        </h1>

        <p className="mb-8 text-[var(--color-muted-foreground)]">
          An unexpected error has occurred. We apologize for the inconvenience.
        </p>

        {error.digest && (
          <p className="mb-4 text-sm text-[var(--color-muted-foreground)]">
            Error ID: {error.digest}
          </p>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-[var(--color-primary-foreground)] transition-colors hover:opacity-90"
          >
            Try again
          </button>

          <a
            href="/"
            className="rounded-lg border border-[var(--color-border)] px-6 py-3 font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-muted)]"
          >
            Go home
          </a>
        </div>
      </motion.div>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background)] px-4">
      <div className="text-center">
        <h1 className="mb-2 text-9xl font-bold text-[var(--color-primary)]">
          404
        </h1>
        <h2 className="mb-4 text-2xl font-semibold text-[var(--color-foreground)]">
          Page Not Found
        </h2>
        <p className="mb-8 text-[var(--color-muted-foreground)]">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block rounded-lg bg-[var(--color-primary)] px-6 py-3 font-medium text-[var(--color-primary-foreground)] transition-colors hover:opacity-90"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

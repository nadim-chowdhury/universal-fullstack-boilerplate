// ============================================
// Home Page
// ============================================

import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold text-[var(--color-foreground)]">
            🚀 Universal Fullstack
          </h1>
          <nav className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-[var(--color-foreground)] hover:text-[var(--color-primary)]"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-[var(--color-primary)] px-4 py-2 text-sm font-medium text-[var(--color-primary-foreground)] transition-colors hover:opacity-90"
            >
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex flex-1 items-center justify-center px-4">
        <div className="max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-bold leading-tight text-[var(--color-foreground)] md:text-6xl">
            Production-Ready
            <br />
            <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] bg-clip-text text-transparent">
              Fullstack Boilerplate
            </span>
          </h1>

          <p className="mb-8 text-lg text-[var(--color-muted-foreground)] md:text-xl">
            Enterprise-grade monorepo with Next.js, NestJS, PostgreSQL, Redis,
            and all the tools you need to build scalable applications.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="w-full rounded-lg bg-[var(--color-primary)] px-8 py-3 font-medium text-[var(--color-primary-foreground)] transition-colors hover:opacity-90 sm:w-auto"
            >
              Start Building →
            </Link>
            <Link
              href="https://github.com"
              className="w-full rounded-lg border border-[var(--color-border)] px-8 py-3 font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-muted)] sm:w-auto"
            >
              View on GitHub
            </Link>
          </div>

          {/* Tech Stack */}
          <div className="mt-16">
            <p className="mb-4 text-sm font-medium text-[var(--color-muted-foreground)]">
              BUILT WITH
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-[var(--color-muted-foreground)]">
              {[
                "Next.js",
                "NestJS",
                "TypeScript",
                "Prisma",
                "PostgreSQL",
                "Redis",
                "Tailwind",
              ].map((tech) => (
                <span key={tech} className="text-sm font-medium">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-border)] py-6">
        <div className="container mx-auto px-4 text-center text-sm text-[var(--color-muted-foreground)]">
          © 2026 Universal Fullstack Boilerplate. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

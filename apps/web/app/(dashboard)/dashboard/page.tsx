"use client";

// ============================================
// Dashboard Page
// ============================================

import { motion } from "framer-motion";
import { ProtectedRoute } from "@/components/common";
import {
  useAppSelector,
  logout,
  useAppDispatch,
  useLogoutMutation,
} from "@/lib/store";
import { useRouter } from "next/navigation";

function DashboardContent() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutMutation().unwrap();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      dispatch(logout());
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      {/* Header */}
      <header className="border-b border-[var(--color-border)] bg-[var(--color-card)]">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold text-[var(--color-foreground)]">
            Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-[var(--color-muted-foreground)]">
              {user?.name || user?.email}
            </span>
            <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-xs font-medium text-[var(--color-primary)]">
              {user?.role}
            </span>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-muted)]"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-6 text-2xl font-bold text-[var(--color-foreground)]">
            Welcome back, {user?.name?.split(" ")[0] || "User"}!
          </h2>

          {/* Stats Grid */}
          <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Total Users", value: "1,234", change: "+12%" },
              { label: "Active Sessions", value: "567", change: "+5%" },
              { label: "Revenue", value: "$12,345", change: "+23%" },
              { label: "Growth Rate", value: "8.5%", change: "+2%" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6"
              >
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  {stat.label}
                </p>
                <p className="mt-2 text-2xl font-bold text-[var(--color-foreground)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-green-500">{stat.change}</p>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-6">
            <h3 className="mb-4 text-lg font-semibold text-[var(--color-foreground)]">
              Quick Actions
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "View Profile", icon: "👤" },
                { label: "Settings", icon: "⚙️" },
                { label: "Analytics", icon: "📊" },
                { label: "Help", icon: "❓" },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex items-center gap-3 rounded-lg border border-[var(--color-border)] p-4 transition-colors hover:bg-[var(--color-muted)]"
                >
                  <span className="text-2xl">{action.icon}</span>
                  <span className="font-medium text-[var(--color-foreground)]">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

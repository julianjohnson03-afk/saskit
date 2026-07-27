import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

/**
 * Dashboard — protected page that shows the authenticated user's info.
 *
 * This page is gated by middleware: unauthenticated users are redirected
 * to /login. The server-side Supabase client also verifies the session
 * as a second layer of defense.
 *
 * This is where YOUR customers will build their app's dashboard.
 * Customize it to show whatever your SaaS needs: analytics, settings, etc.
 */
export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Double-check auth (middleware should catch this, but belt-and-suspenders)
  if (!user) {
    redirect("/login");
  }

  const displayName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "there";

  return (
    <div className="px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:p-12">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Welcome, {displayName}! 👋
          </h1>

          <p className="mt-4 text-gray-500 dark:text-gray-400">
            You&apos;re signed in as{" "}
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {user.email}
            </span>
            .
          </p>

          {/* Placeholder — the buyer builds their app here */}
          <div className="mt-10 rounded-xl border-2 border-dashed border-gray-200 p-8 text-center dark:border-gray-700">
            <svg
              className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              Your app goes here
            </h3>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              This is where you&apos;ll build your SaaS dashboard — analytics
              charts, user management, settings, whatever your product needs.
            </p>
            <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
              Edit{" "}
              <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-brand-600 dark:bg-gray-800 dark:text-brand-400">
                src/app/dashboard/page.tsx
              </code>{" "}
              to get started.
            </p>
          </div>

          {/* Quick links */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <a
              href="https://supabase.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-4 text-sm font-medium text-gray-700 transition-colors hover:border-brand-200 hover:text-brand-600 dark:border-gray-800 dark:text-gray-300 dark:hover:border-brand-800 dark:hover:text-brand-400"
            >
              📚 Supabase Docs →
            </a>
            <a
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-4 text-sm font-medium text-gray-700 transition-colors hover:border-brand-200 hover:text-brand-600 dark:border-gray-800 dark:text-gray-300 dark:hover:border-brand-800 dark:hover:text-brand-400"
            >
              ⚡ Next.js Docs →
            </a>
            <a
              href="https://stripe.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-4 text-sm font-medium text-gray-700 transition-colors hover:border-brand-200 hover:text-brand-600 dark:border-gray-800 dark:text-gray-300 dark:hover:border-brand-800 dark:hover:text-brand-400"
            >
              💳 Stripe Docs →
            </a>
            <a
              href="https://tailwindcss.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-4 text-sm font-medium text-gray-700 transition-colors hover:border-brand-200 hover:text-brand-600 dark:border-gray-800 dark:text-gray-300 dark:hover:border-brand-800 dark:hover:text-brand-400"
            >
              🎨 Tailwind Docs →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

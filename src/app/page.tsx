import Link from "next/link";

/**
 * Landing page — the first thing visitors (and your future customers) see.
 *
 * Sections:
 * - Hero with CTA
 * - Features grid
 * - Audience / who it's for
 * - Pricing summary
 */
export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-950 via-gray-900 to-brand-950 px-6 pb-24 pt-28 sm:pb-32 sm:pt-36">
        {/* Grid pattern overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative mx-auto max-w-3xl text-center">
          <span className="mb-6 inline-block rounded-full bg-brand-500/15 px-4 py-1.5 text-sm font-medium text-brand-300 ring-1 ring-inset ring-brand-500/30">
            Production-ready starter kit
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Your SaaS,{" "}
            <span className="bg-gradient-to-r from-brand-400 to-purple-400 bg-clip-text text-transparent">
              in hours
            </span>{" "}
            not weeks
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-gray-300 sm:text-xl">
            A production-ready Next.js + Supabase starter template with auth,
            payments, and a pre-built landing page — so you can skip the
            boilerplate and ship what matters.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/signup" className="btn-primary px-8 py-4 text-base">
              Get Started Free
            </Link>
            <Link
              href="/pricing"
              className="text-sm font-medium text-gray-400 transition-colors hover:text-gray-200"
            >
              View pricing →
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="bg-white px-6 py-24 dark:bg-gray-950 sm:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Everything you need to launch
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              Skip weeks of boilerplate. Clone, configure, and start building
              your SaaS in minutes.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-2xl border border-gray-200 bg-gray-50/50 p-6 transition-all hover:border-brand-200 hover:bg-white hover:shadow-md dark:border-gray-800 dark:bg-gray-900/50 dark:hover:border-brand-800 dark:hover:bg-gray-900"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                  {feature.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-gray-50 px-6 py-24 dark:bg-gray-900 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
              Built for builders
            </h2>
            <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
              SaaS Kit is for anyone who wants to ship products, not configure
              tooling.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {audiences.map((audience) => (
              <div key={audience.title} className="text-center">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700">
                  {audience.emoji}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {audience.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  {audience.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="bg-white px-6 py-24 dark:bg-gray-950 sm:py-32">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Simple pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            One purchase. Lifetime access. All future updates.
          </p>

          <div className="mt-12 rounded-3xl border border-gray-200 bg-gray-50/50 p-8 shadow-sm dark:border-gray-800 dark:bg-gray-900/50 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
              Lifetime Access
            </p>
            <p className="mt-4 font-extrabold text-gray-900 dark:text-white">
              <span className="text-5xl">$49</span>
              <span className="ml-1 text-xl font-medium text-gray-400">
                / once
              </span>
            </p>

            <ul className="mt-8 space-y-3 text-left text-sm text-gray-600 dark:text-gray-400">
              {pricingFeatures.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m5 13 4 4L19 7"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <Link href="/pricing" className="mt-10 block w-full btn-primary py-4 text-base">
              Get SaaS Kit — $49
            </Link>
            <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
              Secure payment via Stripe
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

// ─── Data ────────────────────────────────────────────────────────────────────

const features = [
  {
    title: "Next.js 14+",
    description:
      "App Router, server components, and the full modern React stack — ready to go.",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0Zm5.572 19.764L9.447 12l8.125-7.764V19.764ZM7.057 6.307h1.652v11.386H7.057V6.307Z" />
      </svg>
    ),
  },
  {
    title: "Supabase",
    description:
      "Auth (email + OAuth), PostgreSQL database, and file storage — all wired up and configured.",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.275 23.698c-.49.337-1.158.106-1.31-.455L7.693 6.917a.935.935 0 0 1 .91-1.17h4.089a.934.934 0 0 1 .91.684l1.268 4.57h3.964a.935.935 0 0 1 .91 1.17l-4.488 16.327a.935.935 0 0 1-1.31.455l.33-1.255Z" />
      </svg>
    ),
  },
  {
    title: "Stripe Payments",
    description:
      "Subscription checkout and webhook handling built in. Start collecting payments on day one.",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M13.977 9.524c0-1.236-.996-1.708-2.632-1.708-1.37 0-2.95.376-4.26 1.037V5.669c1.44-.552 3.005-.84 4.64-.84 3.355 0 5.586 1.65 5.586 4.4 0 4.32-5.926 3.63-5.926 5.497 0 .725.63 1.008 2.04 1.008 1.307 0 2.834-.41 4.065-.987v3.11c-1.364.564-2.962.855-4.398.855-3.436 0-5.713-1.622-5.713-4.472 0-4.397 5.928-3.61 5.928-5.556Z" />
      </svg>
    ),
  },
  {
    title: "Dark Mode",
    description:
      "Full light and dark theme support with Tailwind CSS — respects system preferences.",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1Z" />
      </svg>
    ),
  },
  {
    title: "TypeScript",
    description:
      "End-to-end type safety from your database schema to your UI components.",
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 0h24v24H0V0Zm1.2 1.2v21.6h21.6V1.2H1.2Zm11.712 9.072v1.104h3.96v7.512h1.896V11.376h3.936v-1.104h-9.792ZM8.472 19.32v-1.608H5.28v-5.448H3.36v5.448H.168v1.608h8.304Z" />
      </svg>
    ),
  },
  {
    title: "Responsive",
    description:
      "Looks great on every screen — mobile, tablet, and desktop — powered by Tailwind CSS.",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17 9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
      </svg>
    ),
  },
  {
    title: "Landing Page",
    description:
      "A polished, responsive landing page template you can customize in minutes, not days.",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </svg>
    ),
  },
  {
    title: "Documented",
    description:
      "Clear README with step-by-step setup guide and inline code comments throughout.",
    icon: (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-3-3v6m-7 4h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />
      </svg>
    ),
  },
];

const audiences = [
  {
    emoji: "🚀",
    title: "Indie Developers",
    description:
      "Stop rebuilding auth and billing for every side project. Clone SaaS Kit and focus on your unique idea.",
  },
  {
    emoji: "🏗️",
    title: "Founders",
    description:
      "Validate your SaaS idea in a weekend. Skip weeks of boilerplate and get in front of customers faster.",
  },
  {
    emoji: "💼",
    title: "Agencies",
    description:
      "Deliver client projects on tight timelines. Start every build from a solid, documented foundation.",
  },
];

const pricingFeatures = [
  "Full GitHub repo access",
  "Next.js 14+ with App Router",
  "Supabase auth & database",
  "Stripe subscription payments",
  "Pre-built landing page",
  "Dark mode + responsive",
  "TypeScript throughout",
  "Documentation & README",
];

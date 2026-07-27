import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";

/**
 * Pricing page with Stripe Checkout integration.
 *
 * The "Subscribe" button triggers a server action that creates a Stripe
 * Checkout Session and redirects the user to Stripe's hosted checkout page.
 *
 * To use this, set STRIPE_PRICE_ID in your .env.local to the Price ID
 * from your Stripe dashboard.
 */

export const metadata = {
  title: "Pricing",
  description: "One-time purchase. Lifetime access. All future updates.",
};

async function createCheckoutSession() {
  "use server";

  const priceId = process.env.STRIPE_PRICE_ID;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  if (!priceId) {
    throw new Error(
      "STRIPE_PRICE_ID is not set. Create a Product and Price in your Stripe dashboard, then add the Price ID to your .env.local file.",
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    success_url: `${siteUrl}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/pricing?canceled=true`,
  });

  if (!session.url) {
    throw new Error("Failed to create Stripe checkout session");
  }

  redirect(session.url);
}

export default function PricingPage() {
  return (
    <div className="px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-md text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
          Simple, transparent pricing
        </h1>
        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
          One product, one price. No subscriptions, no upsells.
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

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            One-time payment. Use it on unlimited projects.
          </p>

          <ul className="mt-8 space-y-3 text-left text-sm text-gray-600 dark:text-gray-400">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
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
                {feature}
              </li>
            ))}
          </ul>

          <form action={createCheckoutSession}>
            <button
              type="submit"
              className="mt-10 w-full btn-primary py-4 text-base"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13 5.4 5M7 13l-1.35 5.4a1 1 0 0 0 .98 1.2h10.74a1 1 0 0 0 .98-1.2L17 13m-6 6a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm6 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
                />
              </svg>
              Buy Now — $49
            </button>
          </form>

          <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
            Secure payment via Stripe
          </p>
        </div>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          Have questions?{" "}
          <Link
            href="mailto:support@saskit.dev"
            className="font-medium text-brand-600 hover:text-brand-500 dark:text-brand-400"
          >
            Contact us
          </Link>
        </p>
      </div>
    </div>
  );
}

const features = [
  "Full GitHub repo access",
  "Next.js 14+ with App Router",
  "Supabase auth & database",
  "Stripe subscription payments",
  "Pre-built landing page",
  "Dark mode + responsive design",
  "TypeScript throughout",
  "Comprehensive documentation",
  "Lifetime updates",
  "Use on unlimited projects",
];

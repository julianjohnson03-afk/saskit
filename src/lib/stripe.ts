import Stripe from "stripe";

/**
 * Server-side Stripe client.
 * Initialized with your STRIPE_SECRET_KEY from environment variables.
 *
 * @see https://stripe.com/docs/api
 */
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-12-18.acacia",
  typescript: true,
});

/**
 * Helper to get the Stripe publishable key on the client.
 * Safe to use in client components — this is the public key.
 */
export function getStripePublishableKey(): string {
  const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
  if (!key) {
    throw new Error(
      "Missing NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY environment variable",
    );
  }
  return key;
}

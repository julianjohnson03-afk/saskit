import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import Stripe from "stripe";

/**
 * Stripe webhook endpoint.
 *
 * Receives events from Stripe (like checkout.session.completed) and
 * processes them server-side. This is where you'd:
 * - Grant access to a paid user
 * - Send a welcome email
 * - Provision a license key
 * - Update your database
 *
 * IMPORTANT: You must configure this endpoint in your Stripe dashboard:
 * 1. Go to https://dashboard.stripe.com/webhooks
 * 2. Add an endpoint: https://yourdomain.com/api/webhooks/stripe
 * 3. Select events: checkout.session.completed
 * 4. Copy the signing secret to STRIPE_WEBHOOK_SECRET in .env.local
 *
 * For local development, use the Stripe CLI:
 *   stripe listen --forward-to localhost:3000/api/webhooks/stripe
 */

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      { error: "Missing stripe-signature header" },
      { status: 400 },
    );
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not set");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 },
    );
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error(`Webhook signature verification failed: ${message}`);
    return NextResponse.json(
      { error: `Webhook signature verification failed: ${message}` },
      { status: 400 },
    );
  }

  // Handle the event
  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;

        // TODO: Implement your fulfillment logic here
        // For example:
        // - Mark the user as "paid" in your database
        // - Send a welcome email
        // - Grant access to the purchased resource

        console.log("Checkout completed:", {
          sessionId: session.id,
          customerEmail: session.customer_details?.email,
          amountTotal: session.amount_total,
        });

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 },
    );
  }
}

/**
 * Stripe sends webhooks as POST requests, but some tools ping the
 * endpoint with GET to check if it's alive.
 */
export async function GET() {
  return NextResponse.json({ status: "Stripe webhook endpoint is active" });
}

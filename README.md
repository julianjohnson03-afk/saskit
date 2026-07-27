# 🚀 SaaS Kit

> A production-ready Next.js + Supabase starter template with auth, payments, and a pre-built landing page. Clone it and start building your SaaS in hours, not weeks.

[![Next.js](https://img.shields.io/badge/Next.js-14%2B-black?style=flat&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue?style=flat&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-auth%20%2B%20db-3ecf8e?style=flat&logo=supabase)](https://supabase.com)
[![Stripe](https://img.shields.io/badge/Stripe-payments-635bff?style=flat&logo=stripe)](https://stripe.com)

---

## ✨ What's included

| Feature | Description |
|---------|-------------|
| **Next.js 14+ (App Router)** | Server components, streaming, and the full modern React stack |
| **TypeScript (strict mode)** | End-to-end type safety from database to UI |
| **Tailwind CSS** | Utility-first CSS with a polished design system |
| **Supabase Auth** | Email/password + Google OAuth, fully configured |
| **Protected Routes** | Middleware-based auth gating on `/dashboard/*` |
| **Stripe Payments** | Checkout session creation + webhook handling |
| **Dark Mode** | Tailwind `dark:` classes with a theme toggle |
| **Landing Page** | Hero, features, pricing — ready to customize |
| **Responsive Design** | Looks great on mobile, tablet, and desktop |
| **Comprehensive Docs** | Step-by-step setup guide (this README) |

---

## 📦 Quick Start

### 1. Clone the repo

```bash
git clone https://github.com/julianjohnson03-afk/saskit.git my-saas
cd my-saas
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project (it takes ~2 minutes to provision)
3. Go to **Project Settings > API**
4. Copy your **Project URL** and **anon public key**

#### Configure Auth Providers

1. In your Supabase dashboard, go to **Authentication > Providers**
2. Enable **Email** provider (it's on by default — no extra config needed)
3. (Optional) Enable **Google** provider:
   - Create OAuth credentials in the [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
   - Add `https://<your-project>.supabase.co/auth/v1/callback` to the authorized redirect URIs
   - Copy the Client ID and Client Secret into Supabase

### 4. Set up Stripe

1. Create an account at [stripe.com](https://stripe.com)
2. Go to **Developers > API keys**
3. Copy your **Publishable key** and **Secret key**
4. Create a Product and Price in the [Stripe Dashboard](https://dashboard.stripe.com/products):
   - Product name: "SaaS Kit"
   - Price: $49 (one-time)
   - Copy the **Price ID** (starts with `price_`)

#### Set up the webhook (for local development)

Use the Stripe CLI to forward webhook events to your local server:

```bash
# Install the Stripe CLI: https://stripe.com/docs/stripe-cli
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the **webhook signing secret** (starts with `whsec_`) that the CLI prints.

For production, add the webhook endpoint in the [Stripe Dashboard](https://dashboard.stripe.com/webhooks):
- URL: `https://yourdomain.com/api/webhooks/stripe`
- Events: `checkout.session.completed`

### 5. Configure environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in your values:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRICE_ID=price_...

# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 6. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're live! 🎉

---

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout (navbar, footer, providers)
│   ├── page.tsx                # Landing page (hero, features, pricing)
│   ├── globals.css             # Tailwind + custom styles
│   ├── (auth)/                 # Auth route group
│   │   ├── login/page.tsx      # Login page (email + Google OAuth)
│   │   ├── signup/page.tsx     # Signup page (email + Google OAuth)
│   │   └── auth/callback/route.ts  # OAuth callback handler
│   ├── dashboard/page.tsx      # Protected dashboard (gated by middleware)
│   ├── pricing/page.tsx        # Pricing page with Stripe checkout
│   └── api/
│       └── webhooks/
│           └── stripe/route.ts # Stripe webhook handler
├── components/
│   ├── Navbar.tsx              # Navigation bar with auth-aware links
│   ├── Footer.tsx              # Site footer
│   ├── ThemeProvider.tsx       # Dark/light mode context + persistence
│   └── ThemeToggle.tsx         # Theme toggle button
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Browser Supabase client (Client Components)
│   │   ├── server.ts           # Server Supabase client (Server Components)
│   │   └── middleware.ts       # Middleware Supabase client (auth gating)
│   └── stripe.ts               # Server-side Stripe client
└── middleware.ts                # Next.js middleware (protects /dashboard)
```

---

## 🔐 Authentication

SaaS Kit uses **Supabase Auth** with cookie-based session management via `@supabase/ssr`. Here's how it works:

### Auth flow

1. User signs up or logs in via `/login` or `/signup`
2. Supabase sets a session cookie
3. Middleware (`src/middleware.ts`) checks the cookie on every request
4. Protected routes (`/dashboard/*`) redirect unauthenticated users to `/login`
5. Authenticated users visiting `/login` or `/signup` are redirected to `/dashboard`

### Using the Supabase client

**In Server Components:**
```tsx
import { createClient } from "@/lib/supabase/server";

export default async function MyPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return <div>Hello, {user?.email}</div>;
}
```

**In Client Components:**
```tsx
"use client";
import { createClient } from "@/lib/supabase/client";

export function MyComponent() {
  const supabase = createClient();
  // use supabase...
}
```

### Adding protected routes

Protected routes are handled by middleware. To add a new protected path, edit the matcher in `src/middleware.ts` or add the route under `/dashboard/`.

---

## 💳 Payments (Stripe)

### How it works

1. User clicks "Buy Now" on `/pricing`
2. A **Server Action** creates a Stripe Checkout Session
3. User is redirected to Stripe's hosted checkout page
4. After payment, Stripe redirects to `/dashboard?session_id=...`
5. Stripe sends a `checkout.session.completed` webhook to `/api/webhooks/stripe`
6. Your webhook handler processes the event (fulfill the order)

### Testing payments

Use Stripe's test mode:

| Card Number | Result |
|-------------|--------|
| `4242 4242 4242 4242` | Success |
| `4000 0000 0000 0002` | Decline |
| `4000 0025 0000 3155` | Requires 3D Secure |

Use any future expiry date and any CVC.

### Going live

1. Switch your Stripe keys from `sk_test_` / `pk_test_` to `sk_live_` / `pk_live_`
2. Create a live Product and Price
3. Update `STRIPE_PRICE_ID` in your environment
4. Add your production webhook endpoint in the Stripe Dashboard

---

## 🎨 Customization

### Changing the brand colors

Edit `tailwind.config.ts` — the `brand` color palette uses Indigo by default:

```ts
colors: {
  brand: {
    50: "#eef2ff",
    // ... replace with your brand colors
    600: "#4f46e5", // Primary button color
  },
},
```

### Customizing the landing page

Edit `src/app/page.tsx` — it contains the hero, features, audiences, and pricing CTA sections. Each section has inline data arrays you can modify.

### Adding database tables

1. Create a migration: `supabase migration new my_table`
2. Edit the generated SQL file in `supabase/migrations/`
3. Apply it: `supabase db push`
4. Use the Supabase client to query your new table

Example schema for a profiles table:

```sql
-- supabase/migrations/0001_profiles.sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Users can read their own profile
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);
```

---

## 🚢 Deployment

### Vercel (recommended)

1. Push your repo to GitHub
2. Import the project in [Vercel](https://vercel.com)
3. Add all environment variables from `.env.local.example`
4. Deploy!

### Other platforms

SaaS Kit is a standard Next.js app — it works on any platform that supports Next.js:
- [Netlify](https://netlify.com) (with the Next.js plugin)
- [Railway](https://railway.app)
- [Docker](https://docker.com) (build with the Next.js standalone output)

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Stripe Documentation](https://stripe.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

## 📝 License

This is a commercial product. Upon purchase, you receive a lifetime license to use SaaS Kit on unlimited projects — personal or commercial.

---

## ❓ FAQ

**Do I need to know Next.js to use this?**
Basic React/Next.js knowledge helps, but the README walks you through every step. If you can set environment variables and run `npm run dev`, you're good.

**Can I use this for multiple projects?**
Yes! Your purchase includes a lifetime license for unlimited projects.

**What if I get stuck?**
Reach out to [support@saskit.dev](mailto:support@saskit.dev) — we're happy to help.

**Do I get future updates?**
Yes. All updates to SaaS Kit are included with your purchase.

---

Built with ❤️ by [LaunchKit](https://saskit.dev)

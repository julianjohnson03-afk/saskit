import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "SaaS Kit — Production-Ready Next.js Starter",
    template: "%s | SaaS Kit",
  },
  description:
    "A production-ready Next.js + Supabase starter kit with auth, payments, and a pre-built landing page. Skip the boilerplate and launch faster.",
  keywords: [
    "next.js",
    "supabase",
    "starter kit",
    "saas",
    "boilerplate",
    "template",
  ],
  authors: [{ name: "LaunchKit" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "SaaS Kit",
    title: "SaaS Kit — Production-Ready Next.js Starter",
    description:
      "A production-ready Next.js + Supabase starter kit with auth, payments, and a pre-built landing page.",
  },
};

/**
 * Root layout — wraps every page with:
 * - Inter font
 * - ThemeProvider (dark/light mode)
 * - Navbar
 * - Footer
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col font-sans">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

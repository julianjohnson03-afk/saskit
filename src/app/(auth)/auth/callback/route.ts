import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Auth callback route — handles the OAuth redirect from Supabase.
 *
 * After a user authenticates with Google (or another OAuth provider),
 * Supabase redirects them back to this route with a `code` query parameter.
 * We exchange that code for a session, then redirect the user to their
 * intended destination (or the dashboard).
 *
 * Also used as the email confirmation redirect target.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const redirect = searchParams.get("redirect") || "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      return NextResponse.redirect(`${origin}${redirect}`);
    }
  }

  // If something went wrong, redirect to login with an error
  return NextResponse.redirect(
    `${origin}/login?error=Authentication failed. Please try again.`,
  );
}

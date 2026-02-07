import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      // Check if profile exists, if not create one
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { data: existingProfile } = await supabase
          .from("profiles")
          .select("id")
          .eq("id", user.id)
          .single();

        if (!existingProfile) {
          // Create profile for OAuth user - matching v1 schema
          const username = user.user_metadata?.user_name ||
            user.user_metadata?.preferred_username ||
            user.email?.split("@")[0] ||
            `user_${user.id.slice(0, 8)}`;

          await supabase.from("profiles").insert({
            id: user.id,
            username: username.toLowerCase(),
            display_name: user.user_metadata?.full_name || user.user_metadata?.name || username,
            avatar_url: user.user_metadata?.avatar_url || null,
            bio: null,
            twitter_handle: null,
            github_handle: user.user_metadata?.user_name || null,
            website_url: null,
            plan: 'free',
            streak_current: 0,
            streak_last_date: null,
          });
        }
      }

      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/login?error=auth_callback_error`);
}

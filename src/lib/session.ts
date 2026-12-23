import "server-only";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

/**
 * For private pages. The session lives in a cookie, so reloading a private
 * route keeps a logged-in user on the page instead of bouncing to Login.
 */
export async function requireUser(callbackUrl: string) {
  const session = await getSession();
  if (!session) {
    redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }
  return session.user;
}

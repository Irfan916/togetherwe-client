import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import LoginForm from "@/components/auth/LoginForm";
import { env } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Login" };

type SearchParams = Promise<{ callbackUrl?: string }>;

async function LoginContent({ searchParams }: { searchParams: SearchParams }) {
  const { callbackUrl } = await searchParams;
  const safeCallback =
    callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/dashboard";

  const session = await getSession();
  if (session) redirect(safeCallback);

  return (
    <AuthShell>
      <LoginForm
        callbackUrl={safeCallback}
        googleEnabled={Boolean(env.googleClientId && env.googleClientSecret)}
      />
    </AuthShell>
  );
}

export default function LoginPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-4 py-20"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <LoginContent searchParams={searchParams} />
    </Suspense>
  );
}

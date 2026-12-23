import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import RegisterForm from "@/components/auth/RegisterForm";
import { env } from "@/lib/env";
import { getSession } from "@/lib/session";

export const metadata: Metadata = { title: "Register" };

async function RegisterContent() {
  const session = await getSession();
  if (session) redirect("/dashboard");

  return (
    <AuthShell>
      <RegisterForm googleEnabled={Boolean(env.googleClientId && env.googleClientSecret)} />
    </AuthShell>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-4 py-20"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <RegisterContent />
    </Suspense>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiLogIn, FiMail } from "react-icons/fi";
import { toast } from "react-toastify";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordField from "@/components/auth/PasswordField";
import Logo from "@/components/layout/Logo";
import { signIn } from "@/lib/auth-client";

export default function LoginForm({
  callbackUrl,
  googleEnabled,
}: {
  callbackUrl: string;
  googleEnabled: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (!password) nextErrors.password = "Please enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    const { error } = await signIn.email({ email: email.trim(), password, callbackURL: callbackUrl });
    setBusy(false);
    if (error) {
      toast.error(error.message || "Login failed. Please check your email and password.");
      return;
    }
    toast.success("Welcome back to TogetherWe!");
    router.push(callbackUrl);
    router.refresh();
  };

  return (
    <div>
      <div className="flex justify-center"><Logo /></div>
      <h1 className="mt-6 text-center !text-3xl">Welcome Back!</h1>
      <p className="mt-2 text-center opacity-75">Login to continue your journey with us</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        <div>
          <label htmlFor="login-email" className="label font-medium">Email Address</label>
          <label className={`input flex w-full items-center gap-2 ${errors.email ? "input-error" : ""}`}>
            <FiMail className="opacity-60" />
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="Enter your email address"
              className="grow"
              aria-invalid={Boolean(errors.email)}
            />
          </label>
          {errors.email && <p className="mt-1 text-sm text-error">{errors.email}</p>}
        </div>

        <PasswordField
          id="login-password"
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          error={errors.password}
        />

        <button type="submit" disabled={busy} className="btn btn-primary w-full">
          {busy ? <span className="loading loading-spinner loading-sm" /> : <FiLogIn />} Login
        </button>
      </form>

      {googleEnabled && <GoogleButton callbackUrl={callbackUrl} />}

      <p className="mt-6 text-center text-sm">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-semibold text-primary underline">Register here</Link>
      </p>
    </div>
  );
}

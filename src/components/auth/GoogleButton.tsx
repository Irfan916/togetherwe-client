"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";
import { signIn } from "@/lib/auth-client";

export default function GoogleButton({ callbackUrl }: { callbackUrl: string }) {
  const [busy, setBusy] = useState(false);

  const handleGoogle = async () => {
    setBusy(true);
    const { error } = await signIn.social({ provider: "google", callbackURL: callbackUrl });
    if (error) {
      toast.error(error.message || "Google login failed. Please try again.");
      setBusy(false);
    }
  };

  return (
    <>
      <div className="divider text-sm opacity-70">or continue with</div>
      <button type="button" onClick={handleGoogle} disabled={busy} className="btn btn-outline w-full">
        {busy ? <span className="loading loading-spinner loading-sm" /> : <FcGoogle size={20} />}
        Continue with Google
      </button>
    </>
  );
}

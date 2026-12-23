"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiCheck, FiImage, FiMail, FiUser, FiUserPlus } from "react-icons/fi";
import { toast } from "react-toastify";
import GoogleButton from "@/components/auth/GoogleButton";
import PasswordField from "@/components/auth/PasswordField";
import Logo from "@/components/layout/Logo";
import { signUp } from "@/lib/auth-client";

export default function RegisterForm({ googleEnabled }: { googleEnabled: boolean }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const rules = [
    { label: "At least 6 characters", ok: password.length >= 6 },
    { label: "One uppercase letter", ok: /[A-Z]/.test(password) },
    { label: "One lowercase letter", ok: /[a-z]/.test(password) },
  ];

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 3) nextErrors.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = "Please enter a valid email address.";
    if (photoUrl.trim()) {
      try {
        const url = new URL(photoUrl.trim());
        if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
      } catch {
        nextErrors.photoUrl = "Photo URL must be a valid image URL.";
      }
    }
    if (rules.some((rule) => !rule.ok)) {
      nextErrors.password = "Password must have an uppercase letter, a lowercase letter, and at least 6 characters.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setBusy(true);
    const { error } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      image: photoUrl.trim() || undefined,
      callbackURL: "/dashboard",
    });
    setBusy(false);
    if (error) {
      toast.error(error.message || "Registration failed. Please try again.");
      return;
    }
    toast.success("Account created. Welcome to TogetherWe!");
    router.push("/dashboard");
    router.refresh();
  };

  const field = (
    id: string,
    label: string,
    Icon: typeof FiUser,
    value: string,
    setValue: (value: string) => void,
    props: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div>
      <label htmlFor={id} className="label font-medium">{label}</label>
      <label className={`input flex w-full items-center gap-2 ${errors[id] ? "input-error" : ""}`}>
        <Icon className="opacity-60" />
        <input
          id={id}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="grow"
          aria-invalid={Boolean(errors[id])}
          {...props}
        />
      </label>
      {errors[id] && <p className="mt-1 text-sm text-error">{errors[id]}</p>}
    </div>
  );

  return (
    <div>
      <div className="flex justify-center"><Logo /></div>
      <h1 className="mt-6 text-center !text-3xl">Create Your Account</h1>
      <p className="mt-2 text-center opacity-75">Join TogetherWe and start making a difference</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4" noValidate>
        {field("name", "Full Name", FiUser, name, setName, {
          type: "text",
          autoComplete: "name",
          placeholder: "Enter your full name",
        })}
        {field("email", "Email Address", FiMail, email, setEmail, {
          type: "email",
          autoComplete: "email",
          placeholder: "Enter your email address",
        })}
        {field("photoUrl", "Photo URL", FiImage, photoUrl, setPhotoUrl, {
          type: "url",
          autoComplete: "photo",
          placeholder: "https://example.com/your-photo.jpg",
        })}

        <div>
          <PasswordField
            id="register-password"
            label="Password"
            value={password}
            onChange={setPassword}
            autoComplete="new-password"
            error={errors.password}
          />
          <ul className="mt-2 space-y-1 text-sm">
            {rules.map((rule) => (
              <li key={rule.label} className={`flex items-center gap-2 ${rule.ok ? "text-success" : "opacity-60"}`}>
                <FiCheck className={rule.ok ? "" : "invisible"} /> {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <button type="submit" disabled={busy} className="btn btn-primary w-full">
          {busy ? <span className="loading loading-spinner loading-sm" /> : <FiUserPlus />} Register
        </button>
      </form>

      {googleEnabled && <GoogleButton callbackUrl="/dashboard" />}

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary underline">Login here</Link>
      </p>
    </div>
  );
}

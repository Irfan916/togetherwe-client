"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiImage, FiMail, FiSave, FiUser } from "react-icons/fi";
import { toast } from "react-toastify";
import { updateUser } from "@/lib/auth-client";
import { initials } from "@/lib/format";

export default function ProfileForm({
  name: initialName,
  email,
  image: initialImage,
}: {
  name: string;
  email: string;
  image: string | null;
}) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [image, setImage] = useState(initialImage ?? "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (name.trim().length < 3) next.name = "Please enter your full name.";
    if (image.trim()) {
      try {
        const url = new URL(image.trim());
        if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
      } catch {
        next.image = "Photo URL must be a valid image URL.";
      }
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setBusy(true);
    const { error } = await updateUser({ name: name.trim(), image: image.trim() || undefined });
    setBusy(false);
    if (error) {
      toast.error(error.message || "Could not update your profile.");
      return;
    }
    toast.success("Profile updated successfully");
    router.refresh();
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_2fr]">
      <div className="rounded-box border border-base-300 bg-base-100 p-6 text-center">
        {image.trim() && /^https?:\/\//.test(image.trim()) ? (
          <span className="relative mx-auto block h-28 w-28 overflow-hidden rounded-full">
            <Image src={image.trim()} alt={name} fill sizes="112px" className="object-cover" unoptimized />
          </span>
        ) : (
          <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-primary text-3xl font-bold text-primary-content">
            {initials(name || "?")}
          </span>
        )}
        <h3 className="mt-4">{name}</h3>
        <p className="text-sm opacity-70">{email}</p>
        <span className="badge badge-secondary mt-3 border-none font-semibold">Community Volunteer</span>
      </div>

      <form onSubmit={handleSubmit} className="rounded-box border border-base-300 bg-base-100 p-6" noValidate>
        <h3>Profile Information</h3>
        <div className="mt-4 space-y-4">
          <div>
            <label htmlFor="profile-name" className="label font-medium">Full Name</label>
            <label className={`input flex w-full items-center gap-2 ${errors.name ? "input-error" : ""}`}>
              <FiUser className="opacity-60" />
              <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="grow" />
            </label>
            {errors.name && <p className="mt-1 text-sm text-error">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="profile-email" className="label font-medium">Email Address</label>
            <label className="input flex w-full items-center gap-2 bg-base-200">
              <FiMail className="opacity-60" />
              <input id="profile-email" value={email} readOnly className="grow" />
            </label>
            <p className="mt-1 text-xs opacity-60">Your email is your login ID and cannot be changed here.</p>
          </div>
          <div>
            <label htmlFor="profile-image" className="label font-medium">Profile Photo URL</label>
            <label className={`input flex w-full items-center gap-2 ${errors.image ? "input-error" : ""}`}>
              <FiImage className="opacity-60" />
              <input id="profile-image" type="url" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://example.com/your-photo.jpg" className="grow" />
            </label>
            {errors.image && <p className="mt-1 text-sm text-error">{errors.image}</p>}
          </div>
        </div>
        <button type="submit" disabled={busy} className="btn btn-primary mt-6">
          {busy ? <span className="loading loading-spinner loading-sm" /> : <FiSave />} Save Changes
        </button>
      </form>
    </div>
  );
}

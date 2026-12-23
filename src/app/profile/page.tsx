import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import ProfileForm from "@/components/dashboard/ProfileForm";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Profile Settings" };

async function ProfileContent() {
  const user = await requireUser("/profile");
  return (
    <DashboardShell title="Profile Settings" subtitle="View and update your name and profile picture.">
      <ProfileForm name={user.name} email={user.email} image={user.image ?? null} />
    </DashboardShell>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <ProfileContent />
    </Suspense>
  );
}

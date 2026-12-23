import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import EventForm from "@/components/events/EventForm";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Create Event" };

async function CreateEventContent() {
  await requireUser("/create-event");
  return (
    <DashboardShell
      title="Create Event"
      subtitle="Organize an event and bring people together for a greater cause."
    >
      <EventForm />
    </DashboardShell>
  );
}

export default function CreateEventPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <CreateEventContent />
    </Suspense>
  );
}

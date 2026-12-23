import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import ManageEventsTable from "@/components/dashboard/ManageEventsTable";
import EmptyState from "@/components/ui/EmptyState";
import { getMyEvents } from "@/lib/api";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Manage Events" };

async function ManageContent() {
  await requireUser("/manage-events");
  const events = await getMyEvents().catch(() => null);

  return (
    <DashboardShell title="Manage Events" subtitle="Update or delete the events you created. Only you can change your own events.">
      {events === null ? (
        <EmptyState
          title="Could not load your events"
          message="Our server may be waking up. Please refresh in a few seconds."
          actionHref="/manage-events"
          actionLabel="Try Again"
        />
      ) : events.length === 0 ? (
        <EmptyState
          title="You haven't created any events yet"
          message="Organize your first cleanup, plantation drive or donation camp for your community."
          actionHref="/create-event"
          actionLabel="Create Event"
        />
      ) : (
        <ManageEventsTable events={events} />
      )}
    </DashboardShell>
  );
}

export default function ManageEventsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <ManageContent />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import EventForm from "@/components/events/EventForm";
import EmptyState from "@/components/ui/EmptyState";
import { getEvent } from "@/lib/api";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Update Event" };

type Params = Promise<{ id: string }>;

async function EditContent({ params }: { params: Params }) {
  const user = await requireUser("/manage-events");
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();

  return (
    <DashboardShell title="Update Event" subtitle="Change your event details and save. Volunteers will see the update right away.">
      {event.creatorEmail === user.email ? (
        <EventForm event={event} />
      ) : (
        <EmptyState
          title="This is not your event"
          message="You can only update events that you created."
          actionHref="/manage-events"
          actionLabel="Back to Manage Events"
        />
      )}
    </DashboardShell>
  );
}

export default function EditEventPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <EditContent params={params} />
    </Suspense>
  );
}

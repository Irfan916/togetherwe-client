import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardShell from "@/components/dashboard/DashboardShell";
import EventCard from "@/components/events/EventCard";
import { EventGridSkeleton } from "@/components/events/EventCardSkeleton";
import EmptyState from "@/components/ui/EmptyState";
import { getJoinedEvents } from "@/lib/api";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Joined Events" };

async function JoinedContent() {
  await requireUser("/joined-events");
  const events = await getJoinedEvents().catch(() => null);

  return (
    <DashboardShell title="Joined Events" subtitle="Every event you have joined, sorted by event date.">
      {events === null ? (
        <EmptyState
          title="Could not load your joined events"
          message="Our server may be waking up. Please refresh in a few seconds."
          actionHref="/joined-events"
          actionLabel="Try Again"
        />
      ) : events.length === 0 ? (
        <EmptyState
          title="You haven't joined any events yet"
          message="Find a cleanup, plantation drive or donation camp near you and join with one click."
          actionHref="/upcoming-events"
          actionLabel="Explore Upcoming Events"
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

export default function JoinedEventsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <EventGridSkeleton count={3} />
        </div>
      }
    >
      <JoinedContent />
    </Suspense>
  );
}

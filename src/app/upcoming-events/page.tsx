import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { FiSearch } from "react-icons/fi";
import EventCard from "@/components/events/EventCard";
import { EventGridSkeleton } from "@/components/events/EventCardSkeleton";
import Newsletter from "@/components/home/Newsletter";
import EmptyState from "@/components/ui/EmptyState";
import { getEvents } from "@/lib/api";
import { categoryStyles } from "@/lib/format";
import { images } from "@/lib/site";
import { EVENT_TYPES } from "@/types/event";

export const metadata: Metadata = { title: "Upcoming Events" };

type SearchParams = Promise<{ type?: string; search?: string; sort?: string }>;

async function EventResults({ searchParams }: { searchParams: SearchParams }) {
  const { type, search, sort } = await searchParams;
  let events;
  try {
    events = await getEvents({ type, search });
  } catch {
    return (
      <EmptyState
        title="Events are taking a little longer to load"
        message="Our server may be waking up. Please refresh in a few seconds."
        actionHref="/upcoming-events"
        actionLabel="Try Again"
      />
    );
  }

  const sorted = [...events].sort((a, b) =>
    sort === "newest"
      ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      : new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  if (sorted.length === 0) {
    return (
      <EmptyState
        title="No upcoming events found"
        message={
          search || type
            ? "No events match your search. Try a different keyword or category."
            : "There are no upcoming events right now. Be the first to create one!"
        }
        actionHref="/create-event"
        actionLabel="Create Event"
      />
    );
  }

  return (
    <>
      <p className="mb-5 text-sm opacity-70">
        Showing {sorted.length} upcoming {sorted.length === 1 ? "event" : "events"}
        {type ? ` in ${type}` : ""}
        {search ? ` matching “${search}”` : ""}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </>
  );
}

async function FiltersAndResults({ searchParams }: { searchParams: SearchParams }) {
  const { type, search, sort } = await searchParams;
  const chipHref = (value?: string) => {
    const query = new URLSearchParams();
    if (value) query.set("type", value);
    if (search) query.set("search", search);
    if (sort) query.set("sort", sort);
    const suffix = query.toString();
    return suffix ? `/upcoming-events?${suffix}` : "/upcoming-events";
  };

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <form method="get" className="flex flex-col gap-3 rounded-box bg-base-200 p-4 lg:flex-row lg:items-center">
          <label className="input flex w-full items-center gap-2 bg-base-100 lg:max-w-xs">
            <FiSearch className="opacity-60" />
            <input type="search" name="search" defaultValue={search ?? ""} placeholder="Search events..." className="grow" aria-label="Search events" />
          </label>
          {type && <input type="hidden" name="type" value={type} />}
          <label className="flex items-center gap-2 text-sm">
            Sort by
            <select name="sort" defaultValue={sort ?? "soonest"} className="select select-bordered bg-base-100" aria-label="Sort events">
              <option value="soonest">Soonest First</option>
              <option value="newest">Newest First</option>
            </select>
          </label>
          <button type="submit" className="btn btn-primary">Search</button>
        </form>

        <div className="my-6 flex flex-wrap gap-2" role="navigation" aria-label="Filter by category">
          <Link href={chipHref()} className={`btn btn-sm ${!type ? "btn-primary" : "btn-outline"}`}>
            All Events
          </Link>
          {EVENT_TYPES.map((eventType) => (
            <Link
              key={eventType}
              href={chipHref(eventType)}
              className={`btn btn-sm ${type === eventType ? "btn-primary" : "btn-outline"}`}
            >
              <span className={`h-2 w-2 rounded-full ${categoryStyles[eventType].dot}`} />
              {eventType}
            </Link>
          ))}
        </div>

        <Suspense fallback={<EventGridSkeleton count={6} />}>
          <EventResults searchParams={searchParams} />
        </Suspense>
      </section>

      <Newsletter />
    </>
  );
}

export default function UpcomingEventsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <Image src={images.volunteers} alt="Volunteers standing together" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <span className="badge badge-secondary border-none font-semibold">Discover &amp; Join</span>
          <h1 className="mt-4 text-white">
            Upcoming <span className="text-secondary">Events</span>
          </h1>
          <p className="mt-3 max-w-xl text-white/90">
            Be a part of something meaningful! Find and join community service events near you.
          </p>
        </div>
      </section>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><EventGridSkeleton count={6} /></div>}>
        <FiltersAndResults searchParams={searchParams} />
      </Suspense>
    </>
  );
}

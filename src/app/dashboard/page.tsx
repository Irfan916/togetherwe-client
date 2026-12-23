import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FiArrowRight, FiCalendar, FiClock, FiHeart, FiPlusCircle, FiUsers } from "react-icons/fi";
import DashboardShell from "@/components/dashboard/DashboardShell";
import EventCard from "@/components/events/EventCard";
import EmptyState from "@/components/ui/EmptyState";
import { getDashboardStats, getJoinedEvents, getMyEvents } from "@/lib/api";
import { eventStatus } from "@/lib/format";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Dashboard" };

async function DashboardContent() {
  const user = await requireUser("/dashboard");
  const [stats, myEvents, joinedEvents] = await Promise.all([
    getDashboardStats().catch(() => ({ eventsCreated: 0, eventsJoined: 0, upcomingCreated: 0, communityMembers: 0 })),
    getMyEvents().catch(() => []),
    getJoinedEvents().catch(() => []),
  ]);

  const upcoming = [...myEvents, ...joinedEvents]
    .filter((event, index, all) => all.findIndex((item) => item._id === event._id) === index)
    .filter((event) => eventStatus(event) !== "ended")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 3);

  const cards = [
    { Icon: FiCalendar, value: stats.eventsCreated, label: "Events Created" },
    { Icon: FiUsers, value: stats.eventsJoined, label: "Events Joined" },
    { Icon: FiClock, value: stats.upcomingCreated, label: "Your Upcoming Events" },
    { Icon: FiHeart, value: stats.communityMembers, label: "Community Volunteers" },
  ];

  return (
    <DashboardShell
      title={`Welcome back, ${user.name}!`}
      subtitle="Together, we can build a kinder, greener and healthier community."
    >
      <div className="mb-6">
        <Link href="/create-event" className="btn btn-primary">
          <FiPlusCircle /> {stats.eventsCreated === 0 ? "Create Your First Event" : "Create Another Event"} <FiArrowRight />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(({ Icon, value, label }) => (
          <div key={label} className="rounded-box border border-base-300 bg-base-100 p-5 shadow-sm">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-secondary-content">
              <Icon size={20} />
            </span>
            <p className="mt-3 font-heading text-3xl font-bold">{value}</p>
            <p className="text-sm opacity-70">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 mb-5 flex flex-wrap items-end justify-between gap-3">
        <h2 className="!text-2xl">Your Upcoming Events</h2>
        <Link href="/joined-events" className="btn btn-outline btn-primary btn-sm">
          View Joined Events <FiArrowRight />
        </Link>
      </div>
      {upcoming.length === 0 ? (
        <EmptyState
          title="Nothing coming up yet"
          message="Create an event or join one from the community to see it here."
          actionHref="/upcoming-events"
          actionLabel="Explore Events"
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {upcoming.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><div className="skeleton h-96 w-full rounded-box" /></div>}>
      <DashboardContent />
    </Suspense>
  );
}

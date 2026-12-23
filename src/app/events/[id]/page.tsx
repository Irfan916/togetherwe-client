import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { FiArrowLeft, FiCalendar, FiClock, FiHeart, FiMapPin, FiUsers } from "react-icons/fi";
import EventCard from "@/components/events/EventCard";
import JoinEventButton from "@/components/events/JoinEventButton";
import { getEvent, getEvents } from "@/lib/api";
import { categoryStyles, formatDate, formatTime, initials, spotsLeft, statusLabel } from "@/lib/format";
import { getSession } from "@/lib/session";

type Params = Promise<{ id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { id } = await params;
  const event = await getEvent(id).catch(() => null);
  return { title: event ? event.title : "Event Details" };
}

async function RelatedEvents({ currentId, type }: { currentId: string; type: string }) {
  const events = await getEvents({ type }).catch(() => []);
  const related = events.filter((event) => event._id !== currentId).slice(0, 3);
  if (related.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2>Related Events</h2>
        <Link href="/upcoming-events" className="btn btn-outline btn-primary">View All Events</Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </section>
  );
}

async function EventDetails({ params }: { params: Params }) {
  const { id } = await params;
  const event = await getEvent(id);
  if (!event) notFound();
  const session = await getSession().catch(() => null);

  const style = categoryStyles[event.eventType];
  const organizer = event.creatorName || "TogetherWe Community";
  const left = spotsLeft(event);

  return (
    <>
      <section className="relative overflow-hidden">
        <Image src={event.thumbnail} alt={event.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
          <Link href="/upcoming-events" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-white/90 hover:text-white">
            <FiArrowLeft /> Back to Upcoming Events
          </Link>
          <div>
            <span className={`badge border-none font-semibold ${style.badge}`}>
              <span className={`mr-1.5 h-2 w-2 rounded-full ${style.dot}`} />
              {event.eventType}
            </span>
            <h1 className="mt-4 max-w-3xl text-white">{event.title}</h1>
            <p className="mt-3 flex items-center gap-2 text-white/90">
              <FiMapPin /> {event.location}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[2fr_1fr]">
        <div>
          <div className="grid gap-4 rounded-box border border-base-300 bg-base-100 p-6 sm:grid-cols-3">
            <div className="flex gap-3">
              <FiCalendar className="mt-1 shrink-0 text-primary" size={22} />
              <div>
                <p className="font-semibold">{formatDate(event.date)}</p>
                <p className="text-sm opacity-70">{formatTime(event.date)} – {formatTime(event.endDate)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <FiMapPin className="mt-1 shrink-0 text-primary" size={22} />
              <div>
                <p className="font-semibold">{event.location}</p>
                <p className="text-sm opacity-70">Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="flex gap-3">
              <FiUsers className="mt-1 shrink-0 text-primary" size={22} />
              <div>
                <p className="font-semibold">Organized by</p>
                <p className="text-sm opacity-70">{organizer}</p>
              </div>
            </div>
          </div>

          <h2 className="mt-10">About This Event</h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed opacity-85">{event.description}</p>

          <div className="mt-8 rounded-box bg-secondary/60 p-6">
            <h3 className="flex items-center gap-2"><FiHeart className="text-primary" /> Event Highlights</h3>
            <ul className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <li>Meet fellow volunteers from your community</li>
              <li>All materials are provided by the organizer</li>
              <li>Certificates for active participants</li>
              <li>Make a visible difference in one day</li>
            </ul>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-box border border-base-300 bg-base-200 p-6">
            <JoinEventButton event={event} currentUserEmail={session?.user.email ?? null} />
            <dl className="mt-6 space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <FiUsers className="text-primary" size={20} />
                <div>
                  <dt className="font-heading text-lg font-bold">{event.attendees.length} People Joined</dt>
                  <dd className="opacity-70">{left} of {event.expectedVolunteers} spots left</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiClock className="text-primary" size={20} />
                <div>
                  <dt className="font-heading text-lg font-bold">{statusLabel(event)}</dt>
                  <dd className="opacity-70">Until the event</dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiMapPin className="text-primary" size={20} />
                <div>
                  <dt className="font-heading text-lg font-bold">{event.location}</dt>
                  <dd className="opacity-70">Dhaka, Bangladesh</dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-box border border-base-300 bg-base-100 p-6">
            <h3>Organizer</h3>
            <div className="mt-4 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                {initials(organizer)}
              </span>
              <div>
                <p className="font-semibold">{organizer}</p>
                <p className="text-sm opacity-70">Community Organizer</p>
              </div>
            </div>
          </div>
        </aside>
      </section>

      <RelatedEvents currentId={event._id} type={event.eventType} />
    </>
  );
}

export default function EventDetailsPage({ params }: { params: Params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6" role="status" aria-label="Loading event details">
          <div className="skeleton h-72 w-full rounded-box" />
          <div className="skeleton mt-8 h-8 w-2/3" />
          <div className="skeleton mt-4 h-4 w-full" />
          <div className="skeleton mt-2 h-4 w-5/6" />
        </div>
      }
    >
      <EventDetails params={params} />
    </Suspense>
  );
}

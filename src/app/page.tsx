import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiHeart,
  FiHome,
  FiPlusCircle,
  FiSearch,
  FiShield,
  FiUsers,
} from "react-icons/fi";
import EventCard from "@/components/events/EventCard";
import { EventGridSkeleton } from "@/components/events/EventCardSkeleton";
import Newsletter from "@/components/home/Newsletter";
import EmptyState from "@/components/ui/EmptyState";
import { getUpcomingEvents } from "@/lib/api";
import { galleryImages, images, siteConfig } from "@/lib/site";

const features = [
  {
    Icon: FiSearch,
    title: "Discover Events Near You",
    text: "Find cleanups, plantation drives, donation camps and more happening in your own neighbourhood.",
  },
  {
    Icon: FiPlusCircle,
    title: "Create Your Own Event",
    text: "Organize a social service event in minutes and invite the whole community to join you.",
  },
  {
    Icon: FiUsers,
    title: "Join and Track Volunteering",
    text: "Join events with one click and keep every event you joined or created in your dashboard.",
  },
  {
    Icon: FiShield,
    title: "Safe, Verified Accounts",
    text: "Your events are protected: only you can update or delete the events you created.",
  },
];

const steps = [
  { Icon: FiSearch, title: "Discover", text: "Find community events near you." },
  { Icon: FiUsers, title: "Join", text: "Become a volunteer." },
  { Icon: FiHeart, title: "Make Impact", text: "Help people together." },
];

const statIcons = [FiCalendar, FiUsers, FiHome, FiHeart];

async function RecentEvents() {
  let events;
  try {
    events = await getUpcomingEvents();
  } catch {
    return (
      <EmptyState
        title="Events are taking a little longer to load"
        message="Our server may be waking up. Please refresh in a few seconds."
        actionHref="/upcoming-events"
        actionLabel="Browse Upcoming Events"
      />
    );
  }

  if (events.length === 0) {
    return (
      <EmptyState
        title="No upcoming events yet"
        message="Be the first to organize something meaningful for your community."
        actionHref="/create-event"
        actionLabel="Create Event"
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Banner */}
      <section className="relative overflow-hidden">
        <Image src={images.hero} alt="Volunteers planting a tree together" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/20" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
          <div className="max-w-2xl text-white">
            <h1>
              Small Actions.
              <span className="block text-secondary">Big Changes.</span>
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Join hands with your community to build a better, kinder and greener world.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/upcoming-events" className="btn btn-primary btn-lg">
                Explore Events <FiArrowRight />
              </Link>
              <Link href="/create-event" className="btn btn-lg border-white/70 bg-transparent text-white hover:bg-white hover:text-neutral">
                <FiCalendar /> Create Event
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Community numbers */}
      <section className="border-b border-base-300 bg-base-100">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-4">
          {siteConfig.stats.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <div key={stat.label} className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-content">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="font-heading text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-70">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-wide text-primary">Our Features</p>
          <h2 className="mt-2">Everything You Need to Serve Your Community</h2>
          <p className="mx-auto mt-3 max-w-2xl opacity-75">
            TogetherWe helps neighbours discover, organize and join social service events in their local area.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-box border border-base-300 bg-base-100 p-6 shadow-sm">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-content">
                <Icon size={22} />
              </span>
              <h3 className="mt-4">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Recent upcoming events (6, from the database) */}
      <section className="bg-base-200 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2>Recent Upcoming Events</h2>
              <p className="mt-2 opacity-75">Be a part of something meaningful!</p>
            </div>
            <Link href="/upcoming-events" className="btn btn-primary">
              View All Events <FiArrowRight />
            </Link>
          </div>
          <Suspense fallback={<EventGridSkeleton count={6} />}>
            <RecentEvents />
          </Suspense>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-box bg-secondary/60 px-6 py-10 sm:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
            <div>
              <h2>How It Works?</h2>
              <p className="mt-2 opacity-75">In just a few steps, you can make a difference!</p>
              <Link href="/about" className="btn btn-primary mt-5">
                Learn More <FiArrowRight />
              </Link>
            </div>
            <ol className="grid gap-8 sm:grid-cols-3">
              {steps.map(({ Icon, title, text }, index) => (
                <li key={title} className="text-center">
                  <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-base-100 text-primary shadow-sm">
                    <Icon size={24} />
                    <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-content">
                      {index + 1}
                    </span>
                  </span>
                  <h3 className="mt-3">{title}</h3>
                  <p className="mt-1 text-sm opacity-75">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2>Our Community Gallery</h2>
            <p className="mt-2 opacity-75">Moments from events our volunteers made happen.</p>
          </div>
          <Link href="/gallery" className="btn btn-outline btn-primary">
            View Gallery <FiArrowRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {galleryImages.slice(0, 4).map((image) => (
            <figure key={image.caption} className="group relative aspect-[4/3] overflow-hidden rounded-box">
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white">
                {image.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

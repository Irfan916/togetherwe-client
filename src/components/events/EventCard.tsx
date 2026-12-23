import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiCalendar, FiMapPin, FiUsers } from "react-icons/fi";
import { categoryStyles, formatDateTime, spotsLeft, statusLabel } from "@/lib/format";
import type { EventItem } from "@/types/event";

export default function EventCard({ event }: { event: EventItem }) {
  const joined = event.attendees.length;
  const capacity = Math.max(event.expectedVolunteers, 1);
  const percent = Math.min(100, Math.round((joined / capacity) * 100));
  const left = spotsLeft(event);
  const style = categoryStyles[event.eventType];

  return (
    <article className="card h-full overflow-hidden border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md">
      <figure className="relative aspect-[16/10] w-full shrink-0">
        <Image
          src={event.thumbnail}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <span className={`badge absolute left-3 top-3 border-none font-semibold ${style.badge}`}>
          <span className={`mr-1.5 h-2 w-2 rounded-full ${style.dot}`} />
          {event.eventType}
        </span>
        {left > 0 && left <= 5 && (
          <span className="badge badge-error absolute right-3 top-3 border-none font-semibold">
            Few spots left
          </span>
        )}
        {left === 0 && (
          <span className="badge badge-neutral absolute right-3 top-3 border-none font-semibold">Full</span>
        )}
      </figure>

      <div className="card-body flex-1 gap-2 p-5">
        <h3 className="line-clamp-2">{event.title}</h3>
        <p className="flex items-center gap-2 text-sm opacity-75">
          <FiMapPin className="shrink-0 text-primary" /> {event.location}
        </p>
        <p className="flex items-center gap-2 text-sm opacity-75">
          <FiCalendar className="shrink-0 text-primary" /> {formatDateTime(event.date)}
          <span className="badge badge-ghost badge-sm">{statusLabel(event)}</span>
        </p>

        <div className="mt-auto pt-2">
          <div className="mb-1 flex items-center justify-between text-xs opacity-75">
            <span className="flex items-center gap-1">
              <FiUsers /> {joined} joined
            </span>
            <span>{left} spots left</span>
          </div>
          <progress
            className="progress progress-primary h-2 w-full"
            value={percent}
            max={100}
            aria-label={`${percent}% full`}
          />
          <Link href={`/events/${event._id}`} className="btn btn-primary btn-sm mt-4 w-full">
            View Event <FiArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

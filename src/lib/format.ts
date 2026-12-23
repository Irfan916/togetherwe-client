import type { EventItem, EventStatus, EventType } from "@/types/event";

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  }).format(new Date(iso));
}

export function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  }).format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return `${formatDate(iso)} • ${formatTime(iso)}`;
}

/** Status is always computed from the dates, so pages can never disagree. */
export function eventStatus(event: Pick<EventItem, "date" | "endDate">, now = new Date()): EventStatus {
  if (now > new Date(event.endDate)) return "ended";
  if (now >= new Date(event.date)) return "ongoing";
  return "upcoming";
}

export function statusLabel(event: Pick<EventItem, "date" | "endDate">, now = new Date()): string {
  const status = eventStatus(event, now);
  if (status === "ended") return "Ended";
  if (status === "ongoing") return "Ongoing now";
  const ms = new Date(event.date).getTime() - now.getTime();
  const days = Math.ceil(ms / 86_400_000);
  if (days <= 0) return "Starting soon";
  if (days === 1) return "Tomorrow";
  return `In ${days} days`;
}

export function spotsLeft(event: EventItem): number {
  return Math.max(0, event.expectedVolunteers - event.attendees.length);
}

/** Each category gets its own accent, used on tags, chips and card edges. */
export const categoryStyles: Record<EventType, { badge: string; dot: string }> = {
  Cleanup: { badge: "bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-200", dot: "bg-sky-500" },
  Plantation: { badge: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-200", dot: "bg-green-600" },
  Donation: { badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200", dot: "bg-amber-500" },
  "Blood Donation": { badge: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200", dot: "bg-red-500" },
  Charity: { badge: "bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-200", dot: "bg-pink-500" },
  "Food Distribution": { badge: "bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-200", dot: "bg-orange-500" },
  Others: { badge: "bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-200", dot: "bg-violet-500" },
};

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

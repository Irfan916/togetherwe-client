import { EventGridSkeleton } from "@/components/events/EventCardSkeleton";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
      <div className="skeleton mb-4 h-10 w-64" />
      <div className="skeleton mb-10 h-5 w-96 max-w-full" />
      <EventGridSkeleton count={6} />
    </div>
  );
}

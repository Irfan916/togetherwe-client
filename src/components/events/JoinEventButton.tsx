"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiCheck, FiLogIn, FiUserPlus, FiUserX } from "react-icons/fi";
import { toast } from "react-toastify";
import { joinEventAction, leaveEventAction } from "@/app/actions";
import { useSession } from "@/lib/auth-client";
import { eventStatus } from "@/lib/format";
import type { EventItem } from "@/types/event";

export default function JoinEventButton({
  event,
  currentUserEmail,
}: {
  event: EventItem;
  currentUserEmail?: string | null;
}) {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [busy, setBusy] = useState(false);
  // Server-rendered email avoids a skeleton flash; the client session takes over once loaded.
  const user = session?.user ?? (currentUserEmail ? { email: currentUserEmail } : null);
  const status = eventStatus(event);
  const joined = Boolean(user && event.attendees.includes(user.email));
  const full = event.attendees.length >= event.expectedVolunteers;

  if (status === "ended") {
    return <button type="button" className="btn btn-disabled w-full" disabled>This event has ended</button>;
  }

  if (isPending && currentUserEmail === undefined) {
    return <span className="skeleton h-12 w-full rounded-full" aria-hidden="true" />;
  }

  if (!user) {
    return (
      <Link href={`/login?callbackUrl=${encodeURIComponent(`/events/${event._id}`)}`} className="btn btn-primary w-full">
        <FiLogIn /> Login to Join Event
      </Link>
    );
  }

  const run = async (action: () => Promise<{ ok: boolean; message: string }>) => {
    setBusy(true);
    const result = await action();
    setBusy(false);
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  };

  if (joined) {
    return (
      <div className="space-y-2">
        <p className="flex items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 font-semibold text-secondary-content">
          <FiCheck /> You have joined this event
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={() => run(() => leaveEventAction(event._id))}
          className="btn btn-outline btn-error w-full"
        >
          {busy ? <span className="loading loading-spinner loading-sm" /> : <FiUserX />} Leave Event
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      disabled={busy || full}
      onClick={() => run(() => joinEventAction(event._id))}
      className="btn btn-primary w-full"
    >
      {busy ? <span className="loading loading-spinner loading-sm" /> : <FiUserPlus />}
      {full ? "Event Full" : "Join Event"}
    </button>
  );
}

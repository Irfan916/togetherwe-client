"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { FiEdit2, FiEye, FiTrash2 } from "react-icons/fi";
import { toast } from "react-toastify";
import { deleteEventAction } from "@/app/actions";
import { categoryStyles, formatDateTime, statusLabel } from "@/lib/format";
import type { EventItem } from "@/types/event";

export default function ManageEventsTable({ events }: { events: EventItem[] }) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<EventItem | null>(null);
  const [busy, setBusy] = useState(false);

  const confirmDelete = async () => {
    if (!selected) return;
    setBusy(true);
    const result = await deleteEventAction(selected._id);
    setBusy(false);
    dialogRef.current?.close();
    if (result.ok) {
      toast.success("Event deleted successfully");
      router.refresh();
    } else {
      toast.error(result.message);
    }
    setSelected(null);
  };

  return (
    <>
      <div className="overflow-x-auto rounded-box border border-base-300 bg-base-100">
        <table className="table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Category</th>
              <th>Date</th>
              <th>Joined</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td>
                  <div className="flex items-center gap-3">
                    <span className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-lg">
                      <Image src={event.thumbnail} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <div>
                      <p className="font-semibold">{event.title}</p>
                      <p className="text-sm opacity-70">{event.location}</p>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`badge border-none font-semibold ${categoryStyles[event.eventType].badge}`}>
                    {event.eventType}
                  </span>
                </td>
                <td className="whitespace-nowrap">{formatDateTime(event.date)}</td>
                <td>{event.attendees.length} / {event.expectedVolunteers}</td>
                <td><span className="badge badge-ghost">{statusLabel(event)}</span></td>
                <td>
                  <div className="flex justify-end gap-1">
                    <Link href={`/events/${event._id}`} className="btn btn-ghost btn-sm" aria-label={`View ${event.title}`} title="View event">
                      <FiEye />
                    </Link>
                    <Link href={`/manage-events/${event._id}/edit`} className="btn btn-ghost btn-sm text-primary" aria-label={`Update ${event.title}`} title="Update event">
                      <FiEdit2 />
                    </Link>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm text-error"
                      aria-label={`Delete ${event.title}`}
                      title="Delete event"
                      onClick={() => {
                        setSelected(event);
                        dialogRef.current?.showModal();
                      }}
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog ref={dialogRef} className="modal">
        <div className="modal-box">
          <h3>Delete this event?</h3>
          <p className="py-4">
            “{selected?.title}” will be permanently deleted and volunteers who joined will no longer see it.
            This cannot be undone.
          </p>
          <div className="modal-action">
            <button type="button" className="btn btn-outline" onClick={() => dialogRef.current?.close()}>
              Cancel
            </button>
            <button type="button" className="btn btn-error" disabled={busy} onClick={confirmDelete}>
              {busy ? <span className="loading loading-spinner loading-sm" /> : <FiTrash2 />} Delete Event
            </button>
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button aria-label="Close">close</button>
        </form>
      </dialog>
    </>
  );
}

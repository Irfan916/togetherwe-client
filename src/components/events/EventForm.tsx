"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FiEye, FiMapPin, FiRefreshCw, FiSend, FiUsers } from "react-icons/fi";
import { toast } from "react-toastify";
import { createEventAction, updateEventAction } from "@/app/actions";
import { categoryStyles, formatDateTime } from "@/lib/format";
import { EVENT_TYPES, type EventItem } from "@/types/event";

function toLocalInput(iso?: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export default function EventForm({ event }: { event?: EventItem }) {
  const router = useRouter();
  const isEdit = Boolean(event);
  const [title, setTitle] = useState(event?.title ?? "");
  const [eventType, setEventType] = useState<string>(event?.eventType ?? "Plantation");
  const [date, setDate] = useState(toLocalInput(event?.date));
  const [endDate, setEndDate] = useState(toLocalInput(event?.endDate));
  const [location, setLocation] = useState(event?.location ?? "");
  const [thumbnail, setThumbnail] = useState(event?.thumbnail ?? "");
  const [description, setDescription] = useState(event?.description ?? "");
  const [expectedVolunteers, setExpectedVolunteers] = useState(String(event?.expectedVolunteers ?? 50));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const [minDateTime] = useState(() => toLocalInput(new Date(Date.now() + 60_000).toISOString()));
  const previewImage = /^https?:\/\/.+/.test(thumbnail.trim()) ? thumbnail.trim() : null;
  const style = categoryStyles[(EVENT_TYPES as readonly string[]).includes(eventType) ? (eventType as EventItem["eventType"]) : "Others"];

  const validate = () => {
    const next: Record<string, string> = {};
    if (title.trim().length < 3 || title.trim().length > 100) next.title = "Title must be between 3 and 100 characters.";
    if (!(EVENT_TYPES as readonly string[]).includes(eventType)) next.eventType = "Please choose a valid event type.";
    if (!date || new Date(date) <= new Date()) next.date = "Event date must be in the future.";
    if (!endDate || (date && new Date(endDate) <= new Date(date))) next.endDate = "End time must be after the start time.";
    if (location.trim().length < 3 || location.trim().length > 150) next.location = "Location must be between 3 and 150 characters.";
    try {
      const url = new URL(thumbnail.trim());
      if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
    } catch {
      next.thumbnail = "Thumbnail must be a valid image URL starting with http:// or https://.";
    }
    if (description.trim().length < 10 || description.trim().length > 1000)
      next.description = "Description must be between 10 and 1000 characters.";
    const volunteers = Number(expectedVolunteers);
    if (!Number.isInteger(volunteers) || volunteers < 1) next.expectedVolunteers = "Expected volunteers must be a whole number of at least 1.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (formEvent: React.FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }
    setBusy(true);
    const formData = new FormData(formEvent.currentTarget);
    const result = isEdit && event
      ? await updateEventAction(event._id, formData)
      : await createEventAction(formData);
    setBusy(false);
    if (!result.ok) {
      toast.error(result.message);
      return;
    }
    toast.success(isEdit ? "Event updated successfully" : "Event created successfully");
    router.push(isEdit ? "/manage-events" : "/upcoming-events");
    router.refresh();
  };

  const reset = () => {
    setTitle(event?.title ?? "");
    setEventType(event?.eventType ?? "Plantation");
    setDate(toLocalInput(event?.date));
    setEndDate(toLocalInput(event?.endDate));
    setLocation(event?.location ?? "");
    setThumbnail(event?.thumbnail ?? "");
    setDescription(event?.description ?? "");
    setExpectedVolunteers(String(event?.expectedVolunteers ?? 50));
    setErrors({});
  };

  const inputClass = (key: string) => `input w-full ${errors[key] ? "input-error" : ""}`;
  const errorText = (key: string) => errors[key] && <p className="mt-1 text-sm text-error">{errors[key]}</p>;

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[2fr_1fr]">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <fieldset className="rounded-box border border-base-300 bg-base-100 p-6">
          <legend className="px-2 font-heading text-lg font-bold">1. Event Information</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="event-title" className="label font-medium">Event Title *</label>
              <input id="event-title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Tree Plantation Drive" className={inputClass("title")} />
              {errorText("title")}
            </div>
            <div>
              <label htmlFor="event-type" className="label font-medium">Category *</label>
              <select id="event-type" name="eventType" value={eventType} onChange={(e) => setEventType(e.target.value)} className={`select w-full ${errors.eventType ? "select-error" : ""}`}>
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errorText("eventType")}
            </div>
            <div>
              <label htmlFor="event-date" className="label font-medium">Event Date &amp; Start Time *</label>
              <input id="event-date" name="date" type="datetime-local" min={minDateTime} value={date} onChange={(e) => setDate(e.target.value)} className={inputClass("date")} />
              {errorText("date")}
            </div>
            <div>
              <label htmlFor="event-end-date" className="label font-medium">Event End Time *</label>
              <input id="event-end-date" name="endDate" type="datetime-local" min={date || minDateTime} value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass("endDate")} />
              {errorText("endDate")}
            </div>
            <div>
              <label htmlFor="event-location" className="label font-medium">Location *</label>
              <input id="event-location" name="location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Mirpur 10, Dhaka" className={inputClass("location")} />
              {errorText("location")}
            </div>
            <div>
              <label htmlFor="event-volunteers" className="label font-medium">Expected Volunteers *</label>
              <input id="event-volunteers" name="expectedVolunteers" type="number" min={1} max={100000} value={expectedVolunteers} onChange={(e) => setExpectedVolunteers(e.target.value)} className={inputClass("expectedVolunteers")} />
              {errorText("expectedVolunteers")}
            </div>
          </div>
          <div className="mt-4">
            <label htmlFor="event-description" className="label font-medium">Description *</label>
            <textarea
              id="event-description"
              name="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
              maxLength={1000}
              placeholder="Tell volunteers what this event is about, who it helps, and what they should bring..."
              className={`textarea w-full ${errors.description ? "textarea-error" : ""}`}
            />
            <div className="mt-1 flex justify-between text-xs opacity-60">
              <span>{errors.description && <span className="text-error">{errors.description}</span>}</span>
              <span>{description.length}/1000</span>
            </div>
          </div>
        </fieldset>

        <fieldset className="rounded-box border border-base-300 bg-base-100 p-6">
          <legend className="px-2 font-heading text-lg font-bold">2. Event Image</legend>
          <label htmlFor="event-thumbnail" className="label font-medium">Thumbnail Image URL *</label>
          <input
            id="event-thumbnail"
            name="thumbnail"
            type="url"
            value={thumbnail}
            onChange={(e) => setThumbnail(e.target.value)}
            placeholder="https://example.com/event-image.jpg"
            className={inputClass("thumbnail")}
          />
          {errorText("thumbnail")}
          <p className="mt-2 text-sm opacity-70">Tips: use a clear, attractive landscape image URL. The preview updates as you type.</p>
        </fieldset>

        <div className="flex flex-wrap justify-between gap-3">
          <button type="button" onClick={reset} className="btn btn-outline">
            <FiRefreshCw /> Reset Form
          </button>
          <button type="submit" disabled={busy} className="btn btn-primary">
            {busy ? <span className="loading loading-spinner loading-sm" /> : <FiSend />}
            {isEdit ? "Update Event" : "Publish Event"}
          </button>
        </div>
      </form>

      <aside className="overflow-hidden rounded-box border border-base-300 bg-base-100 xl:sticky xl:top-24">
        <h3 className="flex items-center gap-2 bg-neutral px-5 py-3 text-white"><FiEye /> Live Preview</h3>
        <div className="relative aspect-[16/10] bg-base-200">
          {previewImage ? (
            <Image src={previewImage} alt="Event thumbnail preview" fill sizes="(max-width: 1280px) 100vw, 33vw" className="object-cover" unoptimized />
          ) : (
            <p className="flex h-full items-center justify-center px-6 text-center text-sm opacity-60">
              Paste a thumbnail image URL to see the preview
            </p>
          )}
        </div>
        <div className="space-y-2 p-5">
          <span className={`badge border-none font-semibold ${style.badge}`}>{eventType}</span>
          <h3>{title.trim() || "Your Event Title"}</h3>
          <p className="text-sm opacity-75">
            {date ? formatDateTime(new Date(date).toISOString()) : "Date and time will appear here"}
          </p>
          <p className="flex items-center gap-2 text-sm opacity-75">
            <FiMapPin className="text-primary" /> {location.trim() || "Event location"}
          </p>
          <p className="line-clamp-3 text-sm opacity-75">
            {description.trim() || "Your event description will appear here."}
          </p>
          <p className="flex items-center gap-2 rounded-box bg-secondary/60 px-4 py-3 font-semibold">
            <FiUsers className="text-primary" /> Expected Volunteers: {expectedVolunteers || "—"}
          </p>
        </div>
      </aside>
    </div>
  );
}

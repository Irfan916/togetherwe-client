"use server";

import { revalidatePath } from "next/cache";
import {
  ApiError,
  createEvent,
  deleteEvent,
  joinEvent,
  leaveEvent,
  updateEvent,
} from "@/lib/api";
import { EVENT_TYPES, type EventPayload, type EventType } from "@/types/event";

export interface ActionResult {
  ok: boolean;
  message: string;
  eventId?: string;
}

function parsePayload(formData: FormData): { payload?: EventPayload; error?: string } {
  const get = (key: string) => String(formData.get(key) ?? "").trim();
  const title = get("title");
  const description = get("description");
  const eventType = get("eventType");
  const thumbnail = get("thumbnail");
  const location = get("location");
  const dateValue = get("date");
  const endDateValue = get("endDate");
  const expectedVolunteers = Number(get("expectedVolunteers") || 50);

  if (title.length < 3 || title.length > 100) return { error: "Title must be between 3 and 100 characters." };
  if (description.length < 10 || description.length > 1000)
    return { error: "Description must be between 10 and 1000 characters." };
  if (!(EVENT_TYPES as readonly string[]).includes(eventType))
    return { error: "Please choose a valid event type." };
  try {
    const url = new URL(thumbnail);
    if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error();
  } catch {
    return { error: "Thumbnail must be a valid image URL starting with http:// or https://." };
  }
  if (location.length < 3 || location.length > 150)
    return { error: "Location must be between 3 and 150 characters." };

  const date = new Date(dateValue);
  const endDate = new Date(endDateValue);
  if (!dateValue || Number.isNaN(date.getTime())) return { error: "Please choose a valid event date and time." };
  if (date <= new Date()) return { error: "Event date must be in the future." };
  if (!endDateValue || Number.isNaN(endDate.getTime())) return { error: "Please choose a valid event end time." };
  if (endDate <= date) return { error: "Event end time must be after the start time." };
  if (!Number.isInteger(expectedVolunteers) || expectedVolunteers < 1 || expectedVolunteers > 100000)
    return { error: "Expected volunteers must be a whole number of at least 1." };

  return {
    payload: {
      title,
      description,
      eventType: eventType as EventType,
      thumbnail,
      location,
      date: date.toISOString(),
      endDate: endDate.toISOString(),
      expectedVolunteers,
    },
  };
}

function failure(error: unknown): ActionResult {
  if (error instanceof ApiError) return { ok: false, message: error.message };
  return { ok: false, message: "Something went wrong. Please try again." };
}

function revalidateEventPages(id?: string) {
  revalidatePath("/");
  revalidatePath("/upcoming-events");
  revalidatePath("/manage-events");
  revalidatePath("/joined-events");
  revalidatePath("/dashboard");
  if (id) revalidatePath(`/events/${id}`);
}

export async function createEventAction(formData: FormData): Promise<ActionResult> {
  const { payload, error } = parsePayload(formData);
  if (error || !payload) return { ok: false, message: error ?? "Invalid form." };
  try {
    const result = await createEvent(payload);
    revalidateEventPages(result.event._id);
    return { ok: true, message: result.message, eventId: result.event._id };
  } catch (err) {
    return failure(err);
  }
}

export async function updateEventAction(id: string, formData: FormData): Promise<ActionResult> {
  const { payload, error } = parsePayload(formData);
  if (error || !payload) return { ok: false, message: error ?? "Invalid form." };
  try {
    const result = await updateEvent(id, payload);
    revalidateEventPages(id);
    return { ok: true, message: result.message, eventId: id };
  } catch (err) {
    return failure(err);
  }
}

export async function deleteEventAction(id: string): Promise<ActionResult> {
  try {
    const result = await deleteEvent(id);
    revalidateEventPages(id);
    return { ok: true, message: result.message };
  } catch (err) {
    return failure(err);
  }
}

export async function joinEventAction(id: string): Promise<ActionResult> {
  try {
    const result = await joinEvent(id);
    revalidateEventPages(id);
    return { ok: true, message: result.message, eventId: id };
  } catch (err) {
    return failure(err);
  }
}

export async function leaveEventAction(id: string): Promise<ActionResult> {
  try {
    const result = await leaveEvent(id);
    revalidateEventPages(id);
    return { ok: true, message: result.message, eventId: id };
  } catch (err) {
    return failure(err);
  }
}

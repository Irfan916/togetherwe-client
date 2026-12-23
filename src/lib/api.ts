import "server-only";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { env } from "@/lib/env";
import type { DashboardStats, EventItem, EventPayload } from "@/types/event";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${env.apiUrl}${path}`, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...init.headers,
      },
      cache: "no-store",
    });
  } catch {
    throw new ApiError(503, "Could not reach the TogetherWe server. Please try again in a moment.");
  }

  const data = (await response.json().catch(() => null)) as { message?: string } | T | null;
  if (!response.ok) {
    const message =
      data && typeof data === "object" && "message" in data && data.message
        ? String(data.message)
        : "Something went wrong. Please try again.";
    throw new ApiError(response.status, message);
  }
  return data as T;
}

/** Short-lived JWT issued by BetterAuth; the Express API verifies it via JWKS. */
export async function getApiToken(): Promise<string> {
  const result = await auth.api.getToken({ headers: await headers() });
  if (!result?.token) throw new ApiError(401, "Please log in to continue.");
  return result.token;
}

// ---------- Public reads ----------

export function getUpcomingEvents(): Promise<EventItem[]> {
  return request<EventItem[]>("/api/events/upcoming");
}

export function getEvents(params: { type?: string; search?: string } = {}): Promise<EventItem[]> {
  const query = new URLSearchParams();
  if (params.type) query.set("type", params.type);
  if (params.search) query.set("search", params.search);
  const suffix = query.toString() ? `?${query}` : "";
  return request<EventItem[]>(`/api/events${suffix}`);
}

export async function getEvent(id: string): Promise<EventItem | null> {
  try {
    return await request<EventItem>(`/api/events/${encodeURIComponent(id)}`);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) return null;
    throw error;
  }
}

// ---------- Authenticated reads ----------

export async function getMyEvents(): Promise<EventItem[]> {
  return request<EventItem[]>("/api/my-events", {}, await getApiToken());
}

export async function getJoinedEvents(): Promise<EventItem[]> {
  return request<EventItem[]>("/api/joined-events", {}, await getApiToken());
}

export async function getDashboardStats(): Promise<DashboardStats> {
  return request<DashboardStats>("/api/dashboard-stats", {}, await getApiToken());
}

// ---------- Mutations (called from server actions) ----------

export async function createEvent(payload: EventPayload) {
  return request<{ message: string; event: EventItem }>(
    "/api/events",
    { method: "POST", body: JSON.stringify(payload) },
    await getApiToken(),
  );
}

export async function updateEvent(id: string, payload: EventPayload) {
  return request<{ message: string; event: EventItem }>(
    `/api/events/${encodeURIComponent(id)}`,
    { method: "PUT", body: JSON.stringify(payload) },
    await getApiToken(),
  );
}

export async function deleteEvent(id: string) {
  return request<{ message: string }>(
    `/api/events/${encodeURIComponent(id)}`,
    { method: "DELETE" },
    await getApiToken(),
  );
}

export async function joinEvent(id: string) {
  return request<{ message: string; event: EventItem }>(
    `/api/events/${encodeURIComponent(id)}/join`,
    { method: "POST" },
    await getApiToken(),
  );
}

export async function leaveEvent(id: string) {
  return request<{ message: string; event: EventItem }>(
    `/api/events/${encodeURIComponent(id)}/leave`,
    { method: "POST" },
    await getApiToken(),
  );
}

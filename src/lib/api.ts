import {
  type CalendarEvent,
  type GoogleEventsResponse,
  convertGoogleEvents,
} from "./types";

const CALENDAR_ID =
  "497735682c0f9cebcc726e92c60fbdc8ea1aec9c2e26cc4aba52065c27e76cfc@group.calendar.google.com";

export type EventsFetchParams = {
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  calendarId?: string;
};

/**
 * Fetch events from Google Calendar API via the proxy.
 */
export async function fetchEvents(
  params: EventsFetchParams
): Promise<CalendarEvent[]> {
  const searchParams = new URLSearchParams({
    start_date: params.startDate,
    end_date: params.endDate,
    calendar_id: params.calendarId ?? CALENDAR_ID,
  });

  const res = await fetch(
    `/api/v1/google/events?${searchParams.toString()}`,
    { next: { revalidate: 0 } }
  );

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  const json: GoogleEventsResponse = await res.json();

  if (json.status !== "success" || !Array.isArray(json.data)) {
    throw new Error("Unexpected API response shape");
  }

  return convertGoogleEvents(json.data);
}

/**
 * Get default date range: current month + next 2 months
 */
export function getDefaultDateRange(): EventsFetchParams {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1);
  const end = new Date(now.getFullYear(), now.getMonth() + 3, 0);

  return {
    startDate: formatDate(start),
    endDate: formatDate(end),
  };
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

function formatDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

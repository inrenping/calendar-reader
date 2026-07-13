export type EventType = "marathon" | "trail" | "default";

export type CalendarEvent = {
  id: string;
  title: string;
  date: Date;
  endDate: Date;
  type: EventType;
  description?: string;
  url?: string;
  location?: string;
};

export const eventTypeConfig: Record<EventType, { dotColor: string }> = {
  marathon: { dotColor: "bg-blue-500" },
  trail: { dotColor: "bg-orange-500" },
  default: { dotColor: "bg-zinc-400" },
};

// --- Google Calendar API types ---

export type GoogleEventCreator = {
  email?: string;
};

export type GoogleEventTime = {
  dateTime?: string;
  timeZone?: string;
  date?: string;
};

export type GoogleCalendarEvent = {
  id: string;
  kind: string;
  etag: string;
  status: string;
  htmlLink: string;
  created: string;
  updated: string;
  summary: string;
  description?: string;
  location?: string;
  creator: GoogleEventCreator;
  start: GoogleEventTime;
  end: GoogleEventTime;
  iCalUID: string;
  sequence: number;
  eventType: string;
};

export type GoogleEventsResponse = {
  status: "success" | "error";
  data: GoogleCalendarEvent[];
};

// --- Data transformation ---

/** Infer our event type from Google Calendar event attributes */
export function inferEventType(event: GoogleCalendarEvent): EventType {
  const summary = event.summary?.toLowerCase() ?? "";

  if (
    summary.includes("马拉松") ||
    summary.includes("marathon")
  ) {
    return "marathon";
  }
  if (
    summary.includes("越野")
  ) {
    return "trail";
  }

  return "default";
}

function parseGoogleTime(time: GoogleEventTime): Date {
  if (time.dateTime) return new Date(time.dateTime);
  if (time.date) return new Date(time.date + "T00:00:00");
  return new Date(NaN);
}

/** Convert a Google Calendar API event to our internal CalendarEvent model */
export function convertGoogleEvent(event: GoogleCalendarEvent): CalendarEvent {
  return {
    id: event.id,
    title: event.summary,
    date: parseGoogleTime(event.start),
    endDate: parseGoogleTime(event.end),
    type: inferEventType(event),
    description: event.description,
    url: event.htmlLink,
    location: event.location,
  };
}

/** Convert an array of Google Calendar events */
export function convertGoogleEvents(
  events: GoogleCalendarEvent[]
): CalendarEvent[] {
  return events.map(convertGoogleEvent);
}

export function getEventsForDate(
  events: CalendarEvent[],
  date: Date
): CalendarEvent[] {
  return events.filter(
    (event) =>
      event.date.getFullYear() === date.getFullYear() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getDate() === date.getDate()
  );
}

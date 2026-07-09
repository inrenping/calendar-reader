export type EventType = "race" | "training" | "release" | "registration" | "default";

export type CalendarEvent = {
  id: string;
  title: string;
  date: Date;
  type: EventType;
  description?: string;
  url?: string;
  location?: string;
};

export const eventTypeConfig: Record<
  EventType,
  { label: string; dotColor: string }
> = {
  race: {
    label: "Race",
    dotColor: "bg-orange-500",
  },
  training: {
    label: "Training",
    dotColor: "bg-emerald-500",
  },
  release: {
    label: "Release",
    dotColor: "bg-blue-500",
  },
  registration: {
    label: "Registration",
    dotColor: "bg-purple-500",
  },
  default: {
    label: "Event",
    dotColor: "bg-zinc-400",
  },
};

// --- Google Calendar API types ---

export type GoogleEventCreator = {
  email?: string;
};

export type GoogleEventTime = {
  dateTime: string;
  timeZone: string;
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
  const organizerName =
    (event as any).organizer?.displayName?.toLowerCase() ?? "";

  if (
    summary.includes("马拉松") ||
    summary.includes("越野") ||
    summary.includes("marathon") ||
    summary.includes("race") ||
    summary.includes("run") ||
    summary.includes("赛")
  ) {
    return "race";
  }
  if (
    summary.includes("训练") ||
    summary.includes("training") ||
    summary.includes("workout") ||
    summary.includes("跑步")
  ) {
    return "training";
  }
  if (
    summary.includes("release") ||
    summary.includes("发布") ||
    summary.includes("firmware")
  ) {
    return "release";
  }
  if (
    summary.includes("registration") ||
    summary.includes("报名") ||
    summary.includes("注册") ||
    summary.includes("open")
  ) {
    return "registration";
  }

  return "default";
}

/** Convert a Google Calendar API event to our internal CalendarEvent model */
export function convertGoogleEvent(event: GoogleCalendarEvent): CalendarEvent {
  return {
    id: event.id,
    title: event.summary,
    date: new Date(event.start.dateTime),
    type: inferEventType(event),
    description: event.location
      ? `📍 ${event.location}`
      : undefined,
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

"use client";

import { useMemo } from "react";
import { type CalendarEvent } from "@/lib/types";
import { TimelineItem } from "./timeline-item";
import { format, startOfMonth } from "date-fns";

interface EventTimelineProps {
  events: CalendarEvent[];
  onSelectDate: (date: Date) => void;
}

export function EventTimeline({
  events,
  onSelectDate,
}: EventTimelineProps) {
  const groupedEvents = useMemo(() => {
    const sorted = [...events].sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );
    const groups: { month: Date; events: CalendarEvent[] }[] = [];

    for (const event of sorted) {
      const month = startOfMonth(event.date);
      const existingGroup = groups.find(
        (g) => g.month.getTime() === month.getTime()
      );
      if (existingGroup) {
        existingGroup.events.push(event);
      } else {
        groups.push({ month, events: [event] });
      }
    }

    return groups;
  }, [events]);

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-sm text-zinc-400 dark:text-zinc-500">
          No events found
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {groupedEvents.map((group) => (
        <div key={group.month.toISOString()}>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            {format(group.month, "MMMM yyyy")}
          </h3>
          <div className="relative pl-0">
            {group.events.map((event, index) => (
              <div key={event.id} className="relative">
                {/* Connecting line */}
                {index < group.events.length - 1 && (
                  <div className="absolute left-3.5 top-7 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />
                )}
                <TimelineItem
                  event={event}
                  isFirstInGroup={index === 0}
                  onSelect={onSelectDate}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

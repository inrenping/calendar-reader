"use client";

import { cn } from "@/lib/utils";
import { type CalendarEvent, eventTypeConfig } from "@/lib/types";
import { format } from "date-fns";
import { Calendar } from "lucide-react";

interface TimelineItemProps {
  event: CalendarEvent;
  isFirstInGroup: boolean;
  onSelect: (date: Date) => void;
}

export function TimelineItem({
  event,
  isFirstInGroup,
  onSelect,
}: TimelineItemProps) {
  const config = eventTypeConfig[event.type];
  const dateId = `event-${format(event.date, "yyyy-MM-dd")}`;

  return (
    <div id={dateId} className="relative flex gap-4 pb-6">
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div className="z-10 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className={cn("h-2.5 w-2.5 rounded-full", config.dotColor)} />
        </div>
        {!isFirstInGroup && (
          <div className="absolute top-7 bottom-0 left-3.5 w-px bg-zinc-200 dark:bg-zinc-800" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-1">
        <button
          onClick={() => onSelect(event.date)}
          className="group text-left"
        >
          <h4 className="text-sm font-medium text-zinc-900 transition-colors group-hover:text-primary dark:text-zinc-100">
            {event.title}
          </h4>
        </button>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
          <Calendar className="h-3 w-3" />
          <span>{format(event.date, "EEE, MMM d, yyyy")}</span>
          <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
            {config.label}
          </span>
        </div>
        {event.description && (
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-1">
            {event.description}
          </p>
        )}
      </div>
    </div>
  );
}

"use client";

import { cn } from "@/lib/utils";
import { type CalendarEvent, eventTypeConfig } from "@/lib/types";
import { format, isSameDay } from "date-fns";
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
  const dateId = `event-${format(event.date, "yyyy-MM-dd")}`;
  const sameDay = isSameDay(event.date, event.endDate);
  const dotColor = eventTypeConfig[event.type].dotColor;
  const isPast =
    format(event.date, "yyyy-MM-dd") < format(new Date(), "yyyy-MM-dd");

  return (
    <div id={dateId} className="relative flex gap-4 pb-6">
      {/* Timeline line */}
      <div className="flex flex-col items-center">
        <div className="z-10 flex h-7 w-7 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div className={cn("h-2.5 w-2.5 rounded-full", dotColor)} />
        </div>
        {!isFirstInGroup && (
          <div className="absolute top-7 bottom-0 left-3.5 w-px bg-zinc-200 dark:bg-zinc-800" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 pt-1">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <button
            onClick={() => onSelect(event.date)}
            className="group text-left"
          >
            <h4
              className={cn(
                "text-base font-bold text-zinc-900 transition-colors group-hover:text-primary dark:text-zinc-100",
                isPast && "line-through text-zinc-400 dark:text-zinc-500"
              )}
            >
              {event.title}
              {isPast && (
                <span className="not-italic ml-2 inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-normal text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                  已结束
                </span>
              )}
            </h4>
          </button>
          <div className="shrink-0 text-xs text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
            <Calendar className="inline h-3.5 w-3.5 -mt-0.5 mr-1" />
            {format(event.date, "yyyy年M月d日 HH:mm")} ～{" "}
            {sameDay
              ? format(event.endDate, "HH:mm")
              : format(event.endDate, "yyyy年M月d日 HH:mm")}
          </div>
        </div>
        {event.location && (
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400 line-clamp-1">
            📍 {event.location}
          </p>
        )}
        {event.description && (
          <p className="mt-0.5 flex items-start gap-1 text-sm text-zinc-500 dark:text-zinc-400">
            <span className="shrink-0">📝</span>
            <span className="whitespace-pre-wrap">{event.description}</span>
          </p>
        )}
      </div>
    </div>
  );
}

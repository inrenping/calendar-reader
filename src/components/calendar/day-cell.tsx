"use client";

import { cn } from "@/lib/utils";
import { type CalendarEvent, getEventsForDate } from "@/lib/types";
import { EventDot } from "./event-dot";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { isToday, format } from "date-fns";

interface DayCellProps {
  date: Date;
  events: CalendarEvent[];
  isCurrentMonth: boolean;
  isSelected: boolean;
  onSelect: (date: Date) => void;
}

export function DayCell({
  date,
  events,
  isCurrentMonth,
  isSelected,
  onSelect,
}: DayCellProps) {
  const dayEvents = getEventsForDate(events, date);
  const today = isToday(date);

  return (
    <Tooltip>
      <TooltipTrigger>
        <button
          onClick={() => onSelect(date)}
          className={cn(
            "relative flex h-9 w-full flex-col items-center justify-center rounded-lg text-sm transition-colors",
            "hover:bg-zinc-100 dark:hover:bg-zinc-800",
            !isCurrentMonth &&
              "text-zinc-300 dark:text-zinc-600",
            today &&
              "font-semibold text-primary",
            isSelected &&
              "bg-zinc-100 dark:bg-zinc-800"
          )}
        >
          <span
            className={cn(
              today &&
                "flex h-7 w-7 items-center justify-center rounded-full border border-primary"
            )}
          >
            {format(date, "d")}
          </span>
          {dayEvents.length > 0 && (
            <div className="absolute -bottom-0.5 flex gap-0.5">
              {dayEvents.slice(0, 4).map((event) => (
                <EventDot key={event.id} type={event.type} />
              ))}
              {dayEvents.length > 4 && (
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500">
                  +{dayEvents.length - 4}
                </span>
              )}
            </div>
          )}
        </button>
      </TooltipTrigger>
      {dayEvents.length > 0 && (
        <TooltipContent>
          <div className="space-y-1">
            {dayEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-2">
                <EventDot type={event.type} />
                <span className="text-xs font-medium">{event.title}</span>
              </div>
            ))}
          </div>
        </TooltipContent>
      )}
    </Tooltip>
  );
}

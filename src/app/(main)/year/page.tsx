"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  type CalendarEvent,
  type EventType,
  getEventsForDate,
} from "@/lib/types";
import { fetchEvents, formatDate } from "@/lib/api";
import { cn } from "@/lib/utils";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isToday,
} from "date-fns";
import { zhCN } from "date-fns/locale";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const WEEKDAYS = ["一", "二", "三", "四", "五", "六", "日"];

/* ── event ring color ── */
const eventRingColor: Record<EventType, string> = {
  marathon:
    "ring-2 ring-blue-500/80 ring-offset-1 ring-offset-background",
  trail:
    "ring-2 ring-orange-500/80 ring-offset-1 ring-offset-background",
  default:
    "ring-2 ring-zinc-400/80 ring-offset-1 ring-offset-background",
};

const eventBgColor: Record<EventType, string> = {
  marathon: "bg-blue-500",
  trail: "bg-orange-500",
  default: "bg-zinc-400",
};

function getPrimaryType(events: CalendarEvent[]): EventType {
  if (events.some((e) => e.type === "marathon")) return "marathon";
  if (events.some((e) => e.type === "trail")) return "trail";
  return "default";
}

/* ── Compact month card ── */
function YearMonthCard({
  month,
  events,
}: {
  month: Date;
  events: CalendarEvent[];
}) {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  return (
    <Card className="p-3">
      <h3 className="mb-2 text-center text-xs font-semibold text-zinc-500 dark:text-zinc-400">
        {format(month, "M月", { locale: zhCN })}
      </h3>

      {/* Weekday headers */}
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="flex h-5 items-center justify-center text-[10px] font-medium text-zinc-400 dark:text-zinc-500"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7">
        {days.map((day) => {
          const dayEvents = getEventsForDate(events, day);
          const inMonth = day.getMonth() === month.getMonth();
          const today = isToday(day);
          const hasEvent = dayEvents.length > 0;
          const primaryType = hasEvent ? getPrimaryType(dayEvents) : null;

          if (!inMonth) {
            return <div key={day.toISOString()} className="h-7 w-full" />;
          }

          return (
            <Tooltip key={day.toISOString()}>
              <TooltipTrigger>
                <button
                  className={cn(
                    "flex h-7 w-full items-center justify-center rounded-md text-xs transition-colors",
                    !hasEvent && "text-zinc-700 dark:text-zinc-300",
                    today && "font-bold text-primary"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-6 w-6 items-center justify-center rounded-full",
                      today && "border border-primary",
                      hasEvent &&
                      primaryType &&
                      eventRingColor[primaryType]
                    )}
                  >
                    {format(day, "d")}
                  </span>
                </button>
              </TooltipTrigger>
              {hasEvent && (
                <TooltipContent>
                  <div className="space-y-2">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-start gap-2.5"
                      >
                        <span
                          className={cn(
                            "mt-1 h-2 w-2 shrink-0 rounded-full",
                            eventBgColor[event.type]
                          )}
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-medium">
                            {event.title}
                          </div>
                          <div className="mt-0.5 text-xs text-zinc-400">
                            {format(event.date, "HH:mm")} - {format(event.endDate, "HH:mm")}
                            {event.location &&
                              ` · ${event.location}`}
                          </div>
                          {event.description && (
                            <div className="mt-1 max-w-[400px] truncate text-xs text-zinc-500">
                              {event.description}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </Card>
  );
}

/* ── Page ── */
export default function YearPage() {
  const year = new Date().getFullYear();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch events for the whole year
  useEffect(() => {
    const startDate = formatDate(new Date(year, 0, 1));
    const endDate = formatDate(new Date(year, 11, 31));

    fetchEvents({ startDate, endDate })
      .then(setEvents)
      .catch(() => {
        // ignore
      })
      .finally(() => setLoading(false));
  }, [year]);

  const months = Array.from({ length: 12 }, (_, i) => new Date(year, i, 1));

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center py-20 text-sm text-zinc-400">
          加载中...
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {months.map((month) => (
            <YearMonthCard
              key={month.getMonth()}
              month={month}
              events={events}
            />
          ))}
        </div>
      )}
    </>
  );
}

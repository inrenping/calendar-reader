"use client";

import { useState, useEffect, useCallback } from "react";
import { addMonths, format } from "date-fns";
import { Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { MonthCalendar } from "@/components/calendar/month-calendar";
import { EventTimeline } from "@/components/timeline/event-timeline";
import { Card } from "@/components/ui/card";
import { type CalendarEvent } from "@/lib/types";
import { fetchEvents, getDateRangeForMonth } from "@/lib/api";

export default function Home() {
  const [baseMonth, setBaseMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCalendar, setShowCalendar] = useState(false);

  const nextMonth = addMonths(baseMonth, 1);

  // Fetch events when baseMonth changes
  useEffect(() => {
    const range = getDateRangeForMonth(baseMonth);
    setLoading(true);
    fetchEvents(range)
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [baseMonth]);

  const handleSelectDate = useCallback((date: Date) => {
    setSelectedDate(date);
    setTimeout(() => {
      const dateStr = format(date, "yyyy-MM-dd");
      const el = document.getElementById(`event-${dateStr}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  }, []);

  return (
    <>
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <DashboardHeader />
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-16 sm:px-6 lg:px-8">
        {/* Calendar Section */}
        <section className="mb-10 animate-fade-in-up">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-1">
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowCalendar((v) => !v)}
                className="flex items-center gap-1 text-xs text-zinc-500 sm:hidden dark:text-zinc-400"
              >
                {showCalendar ? "收起日历" : "展开日历"}
                {showCalendar ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
              <input
                type="month"
                value={format(baseMonth, "yyyy-MM")}
                onChange={(e) => {
                  if (e.target.value) {
                    const [year, month] = e.target.value.split("-").map(Number);
                    setBaseMonth(new Date(year, month - 1, 1));
                  }
                }}
                className="rounded-lg border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>
          </div>
          <div className={showCalendar ? "block" : "hidden sm:block"}>
            <Card className="p-4 sm:p-6">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
                </div>
              ) : (
                <div className="grid gap-8 sm:grid-cols-2">
                  <MonthCalendar
                    month={baseMonth}
                    events={events}
                    selectedDate={selectedDate}
                    onSelectDate={handleSelectDate}
                  />
                  <MonthCalendar
                    month={nextMonth}
                    events={events}
                    selectedDate={selectedDate}
                    onSelectDate={handleSelectDate}
                  />
                </div>
              )}
            </Card>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="animate-fade-in-up">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Upcoming Events
          </h2>
          <Card className="p-4 sm:p-6">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
              </div>
            ) : events.length > 0 ? (
              <EventTimeline
                events={events}
                onSelectDate={handleSelectDate}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  No upcoming events
                </p>
              </div>
            )}
          </Card>
        </section>
      </main>
    </>
  );
}

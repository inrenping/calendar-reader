"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, Loader2, X } from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/header";
import { EventTimeline } from "@/components/timeline/event-timeline";
import { Card } from "@/components/ui/card";
import { type CalendarEvent } from "@/lib/types";
import { fetchEvents, formatDate } from "@/lib/api";

const now = new Date();
const defaultStart = new Date(now.getFullYear(), now.getMonth(), 1);
const defaultEnd = new Date(now.getFullYear(), now.getMonth() + 6, 1);

export default function Home() {
  const [allEvents, setAllEvents] = useState<CalendarEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(formatDate(defaultStart));
  const [endDate, setEndDate] = useState(formatDate(defaultEnd));
  const [nameFilter, setNameFilter] = useState("");

  const handleQuery = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchEvents({
        startDate,
        endDate,
      });
      setAllEvents(data);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate]);

  // 客户端筛选：名称变动只过滤已有数据
  useEffect(() => {
    const filtered = nameFilter
      ? allEvents.filter((e) => e.title.includes(nameFilter))
      : allEvents;
    setFilteredEvents(filtered);
  }, [allEvents, nameFilter]);

  // 日期变化自动重新请求（300ms 防抖）
  useEffect(() => {
    const timer = setTimeout(() => {
      handleQuery();
    }, 300);
    return () => clearTimeout(timer);
  }, [handleQuery]);

  const handleSelectDate = useCallback((date: Date) => {
    setTimeout(() => {
      const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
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
        {/* Filter Section */}
        <section className="mb-6 animate-fade-in-up">
          <Card className="p-4 sm:p-6">
            <div className="flex flex-wrap items-end gap-3">
              <div className="relative min-w-[200px] flex-1">
                <input
                  type="text"
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  placeholder="活动名称"
                  className="w-full rounded-lg border border-zinc-300 bg-white px-2 py-1.5 pr-7 text-sm text-zinc-900 placeholder-zinc-400 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500"
                />
                {nameFilter && (
                  <button
                    onClick={() => setNameFilter("")}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-900 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100"
              />
              <button
                onClick={handleQuery}
                disabled={loading}
                className="flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-sm font-medium text-zinc-50 hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Search className="h-4 w-4" />
                查询
              </button>
            </div>
          </Card>
        </section>

        {/* Timeline Section */}
        <section className="animate-fade-in-up">
          <Card className="p-4 sm:p-6">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <Loader2 className="h-5 w-5 animate-spin text-zinc-400" />
              </div>
            ) : filteredEvents.length > 0 ? (
              <EventTimeline
                events={filteredEvents}
                onSelectDate={handleSelectDate}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <p className="text-sm text-zinc-400 dark:text-zinc-500">
                  暂无匹配的活动
                </p>
              </div>
            )}
          </Card>
        </section>
      </main>
    </>
  );
}

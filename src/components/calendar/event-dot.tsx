import { cn } from "@/lib/utils";
import { type EventType, eventTypeConfig } from "@/lib/types";

export function EventDot({ type }: { type: EventType }) {
  return (
    <div
      className={cn(
        "h-1.5 w-1.5 rounded-full",
        eventTypeConfig[type].dotColor
      )}
    />
  );
}

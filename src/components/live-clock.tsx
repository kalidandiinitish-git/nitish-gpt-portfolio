"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

/** Live local time in Hyderabad (IST), updates every second. */
export function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-muted" suppressHydrationWarning>
      <Clock size={13} className="text-primary" />
      {time} IST · Hyderabad
    </span>
  );
}

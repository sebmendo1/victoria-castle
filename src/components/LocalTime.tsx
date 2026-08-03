"use client";

import { useEffect, useState } from "react";

interface LocalTimeProps {
  timezone: string;
  className?: string;
}

export function LocalTime({ timezone, className }: LocalTimeProps) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    function updateTime() {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setTime(formatted);
    }

    updateTime();
    const interval = window.setInterval(updateTime, 60_000);
    return () => window.clearInterval(interval);
  }, [timezone]);

  if (!time) return null;

  return <span className={className}>{time}</span>;
}

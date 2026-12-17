"use client";

import { useSyncExternalStore } from "react";
import { schedule, timezone } from "@/lib/site";

type Status = { open: boolean; label: string };

/** Current hour (fractional) and weekday in the venue's timezone. */
function venueNow(): { day: number; hour: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());

  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dayMap: Record<string, number> = {
    Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
  };
  const day = dayMap[get("weekday")] ?? 0;
  // Intl can emit "24" for midnight — normalize to 0.
  const rawHour = parseInt(get("hour"), 10) % 24;
  const hour = rawHour + parseInt(get("minute"), 10) / 60;
  return { day, hour };
}

function computeStatus(): Status {
  const { day, hour } = venueNow();
  const today = schedule[day];

  if (hour >= today.open && hour < today.close) {
    const closesAt = today.close % 24;
    const closeLabel =
      today.close >= 24
        ? "midnight"
        : `${((closesAt + 11) % 12) + 1}${closesAt >= 12 ? " PM" : " AM"}`;
    return { open: true, label: `Open now · until ${closeLabel}` };
  }

  // Closed — find the next opening.
  if (hour < today.open) {
    const opensAt = today.open;
    return {
      open: false,
      label: `Closed · opens ${((opensAt + 11) % 12) + 1} ${opensAt >= 12 ? "PM" : "AM"}`,
    };
  }
  // Past close for today — the next opening is tomorrow's, which is not the
  // same every day now that weekends open at 10.
  const tomorrow = schedule[(day + 1) % 7].open;
  return {
    open: false,
    label: `Closed · opens ${((tomorrow + 11) % 12) + 1} ${tomorrow >= 12 ? "PM" : "AM"}`,
  };
}

// The clock lives outside React, so read it as an external store.
// Re-check once a minute.
function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 60_000);
  return () => clearInterval(id);
}

// useSyncExternalStore compares snapshots with Object.is, so hand back the
// same object until the status actually changes.
let lastStatus: Status | null = null;
function getSnapshot(): Status {
  const next = computeStatus();
  if (
    lastStatus === null ||
    lastStatus.open !== next.open ||
    lastStatus.label !== next.label
  ) {
    lastStatus = next;
  }
  return lastStatus;
}

// Pages are prerendered, and the server can't know the visitor's "now".
// Render nothing on the server and during hydration to avoid a mismatch.
function getServerSnapshot(): Status | null {
  return null;
}

export default function OpenStatus({ className = "" }: { className?: string }) {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (!status) return null;

  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-medium ${className}`}
      aria-live="polite"
    >
      <span className="relative flex h-2.5 w-2.5">
        {status.open && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
        )}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            status.open ? "bg-emerald-400" : "bg-cream/40"
          }`}
        />
      </span>
      {status.label}
    </span>
  );
}

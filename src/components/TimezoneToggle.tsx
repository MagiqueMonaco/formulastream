"use client";

import { useTimezone } from "@/context/TimeContext";

export default function TimezoneToggle() {
  const { timezone, setTimezone } = useTimezone();

  return (
    <div className="segmented-control">
      <button
        type="button"
        onClick={() => setTimezone("track")}
        className={`segmented-option ${timezone === "track" ? "is-active" : ""}`}
      >
        Track time
      </button>
      <button
        type="button"
        onClick={() => setTimezone("local")}
        className={`segmented-option ${timezone === "local" ? "is-active" : ""}`}
      >
        Local time
      </button>
    </div>
  );
}

"use client";

import TimezoneToggle from "@/components/TimezoneToggle";

interface SeasonHeaderProps {
  totalRaces: number;
  season: string;
}

export default function SeasonHeader({
  totalRaces,
  season,
}: SeasonHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-start lg:justify-between">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          {season} race calendar
        </h1>
        <p className="text-sm leading-6 text-[var(--muted-foreground)]">
          {totalRaces} races scheduled for the current season.
        </p>
      </div>

      <TimezoneToggle />
    </div>
  );
}

"use client";

import { useState } from "react";
import EmptyState from "@/components/EmptyState";
import SeasonRaceCard from "@/components/SeasonRaceCard";
import TimezoneToggle from "@/components/TimezoneToggle";
import { F1Race } from "@/services/f1";

export default function CalendarClientView({ races }: { races: F1Race[] }) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredRaces = races.filter((race) => {
    const query = searchQuery.toLowerCase();

    return (
      race.raceName.toLowerCase().includes(query) ||
      race.Circuit.circuitName.toLowerCase().includes(query) ||
      race.Circuit.Location.country.toLowerCase().includes(query)
    );
  });

  const now = new Date();
  const upcomingRace = races.find((race) => new Date(`${race.date}T${race.time}`) > now);

  return (
    <div className="page-shell space-y-6 pb-16">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
            {races[0]?.season} race calendar
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-[var(--muted-foreground)]">
            Search by Grand Prix name, circuit, or country and switch between
            track time and your local time.
          </p>
        </div>
      </header>

      <section className="surface p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full lg:max-w-md">
            <label
              htmlFor="calendar-search"
              className="mb-2 block text-sm font-medium text-[var(--foreground)]"
            >
              Search schedule
            </label>
            <input
              id="calendar-search"
              type="text"
              placeholder="Try Australia, Suzuka, or Bahrain"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="field"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
            <p className="text-sm text-[var(--muted-foreground)]">
              {filteredRaces.length} of {races.length} races
            </p>
            <TimezoneToggle />
          </div>
        </div>
      </section>

      {filteredRaces.length === 0 ? (
        <EmptyState
          title="No races match that search"
          message="Try a Grand Prix name, circuit, or country instead."
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {filteredRaces.map((race) => (
            <SeasonRaceCard
              key={race.round}
              race={race}
              isNext={race.round === upcomingRace?.round}
            />
          ))}
        </div>
      )}
    </div>
  );
}

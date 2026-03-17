"use client";

import { useEffect, useState } from "react";
import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import { getCircuitTimezone } from "@/utils/timezones";
import StatusBadge from "@/components/StatusBadge";
import TimezoneToggle from "@/components/TimezoneToggle";

interface SessionCountdownProps {
  race: F1Race;
}

interface SessionDisplay {
  id: string;
  name: string;
  startTime: Date;
  endTime: Date;
}

function buildSessions(race: F1Race): SessionDisplay[] {
  const sessions: SessionDisplay[] = [];

  const addSession = (
    id: string,
    name: string,
    dateStr?: string,
    timeStr?: string,
    durationMinutes = 60,
  ) => {
    if (!dateStr || !timeStr) {
      return;
    }

    const startTime = new Date(`${dateStr}T${timeStr}`);
    const endTime = new Date(startTime.getTime() + durationMinutes * 60000);
    sessions.push({ id, name, startTime, endTime });
  };

  addSession("fp1", "Practice 1", race.FirstPractice?.date, race.FirstPractice?.time);
  addSession("fp2", "Practice 2", race.SecondPractice?.date, race.SecondPractice?.time);
  addSession("fp3", "Practice 3", race.ThirdPractice?.date, race.ThirdPractice?.time);
  addSession("quali", "Qualifying", race.Qualifying?.date, race.Qualifying?.time);
  addSession(
    "sprint-shootout",
    "Sprint Shootout",
    race.SprintShootout?.date,
    race.SprintShootout?.time,
    45,
  );
  addSession("sprint", "Sprint", race.Sprint?.date, race.Sprint?.time);
  addSession("race", "Grand Prix", race.date, race.time, 120);

  return sessions.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());
}

export default function SessionCountdown({ race }: SessionCountdownProps) {
  const [now, setNow] = useState<Date | null>(null);
  const { timezone, trackTimezone, setTrackTimezone } = useTimezone();

  useEffect(() => {
    setTrackTimezone(getCircuitTimezone(race.Circuit.circuitId));
    setNow(new Date());

    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, [race.Circuit.circuitId, setTrackTimezone]);

  const sessions = buildSessions(race);

  if (!now) {
    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="h-7 w-56 rounded bg-[var(--surface-muted)]" />
          <div className="h-4 w-72 rounded bg-[var(--surface-muted)]" />
        </div>
        <div className="surface-muted h-56" />
      </div>
    );
  }

  const formatCountdown = (targetTime: Date) => {
    const diff = targetTime.getTime() - now.getTime();

    if (diff <= 0) {
      return "00:00:00";
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const time = [hours, minutes, seconds]
      .map((value) => value.toString().padStart(2, "0"))
      .join(":");

    return days > 0 ? `${days}d ${time}` : time;
  };

  const formatStartTime = (date: Date) =>
    date.toLocaleString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZone: timezone === "track" ? trackTimezone : undefined,
    });

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {race.raceName}
          </h2>
          <p className="text-sm text-[var(--muted-foreground)]">
            {race.Circuit.circuitName}, {race.Circuit.Location.country}
          </p>
          <p className="text-sm text-[var(--muted-foreground)]">
            Round {race.round}
          </p>
        </div>

        <TimezoneToggle />
      </div>

      <div className="surface-muted overflow-hidden">
        <div className="divide-y divide-[var(--border)]">
          {sessions.map((session) => {
            const isFinished = now > session.endTime;
            const isLive = now >= session.startTime && now <= session.endTime;
            const isMainRace = session.id === "race";

            return (
              <div
                key={session.id}
                className={`grid gap-3 p-4 md:grid-cols-[minmax(0,1fr)_minmax(190px,auto)_minmax(110px,auto)] md:items-center ${
                  isLive
                    ? "bg-[rgba(225,6,0,0.08)]"
                    : isMainRace
                      ? "bg-[rgba(255,255,255,0.02)]"
                      : ""
                }`}
              >
                <div className="space-y-1">
                  <div className="text-sm font-medium text-[var(--foreground)]">
                    {session.name}
                  </div>
                  <div className="text-sm text-[var(--muted-foreground)]">
                    Ends{" "}
                    {session.endTime.toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                      timeZone: timezone === "track" ? trackTimezone : undefined,
                    })}
                  </div>
                </div>

                <div className="text-sm text-[var(--muted-foreground)]">
                  {formatStartTime(session.startTime)}
                </div>

                <div className="text-left md:text-right">
                  {isLive ? (
                    <StatusBadge label="Live" tone="live" />
                  ) : isFinished ? (
                    <StatusBadge label="Finished" tone="muted" />
                  ) : (
                    <div className="space-y-1">
                      <div className="font-mono text-sm text-[var(--foreground)]">
                        {formatCountdown(session.startTime)}
                      </div>
                      <div className="text-xs text-[var(--muted-foreground)]">
                        Starts in
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

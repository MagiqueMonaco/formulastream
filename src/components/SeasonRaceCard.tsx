"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import { useTimezone } from "@/context/TimeContext";
import { F1Race } from "@/services/f1";
import { getFlagUrl } from "@/utils/countryFlags";
import { getCircuitTimezone } from "@/utils/timezones";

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

function getDateRange(sessions: SessionDisplay[]) {
  if (sessions.length === 0) {
    return "";
  }

  const first = sessions[0].startTime;
  const last = sessions[sessions.length - 1].startTime;
  const firstMonth = first.toLocaleString("en-US", { month: "short" });
  const lastMonth = last.toLocaleString("en-US", { month: "short" });
  const firstDay = first.getDate();
  const lastDay = last.getDate();

  return firstMonth === lastMonth
    ? `${firstMonth} ${firstDay}-${lastDay}`
    : `${firstMonth} ${firstDay} - ${lastMonth} ${lastDay}`;
}

export default function SeasonRaceCard({
  race,
  isNext = false,
}: {
  race: F1Race;
  isNext?: boolean;
}) {
  const { timezone } = useTimezone();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const sessions = buildSessions(race);
  const trackTimezone = getCircuitTimezone(race.Circuit.circuitId);
  const now = new Date();
  const firstSession = sessions[0]?.startTime;
  const lastSession = sessions[sessions.length - 1]?.endTime;
  const isLiveWeekend = Boolean(
    firstSession && lastSession && now >= firstSession && now <= lastSession,
  );
  const isFinished = Boolean(lastSession && now > lastSession);

  const formatSessionMeta = (date: Date) =>
    mounted
      ? date.toLocaleString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          hour: "numeric",
          minute: "2-digit",
          timeZone: timezone === "track" ? trackTimezone : undefined,
        })
      : "Loading time";

  return (
    <article
      className={`surface overflow-hidden ${
        isNext ? "border-[var(--border-strong)]" : ""
      }`}
    >
      <div className="border-b border-[var(--border)] p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted-foreground)]">
              <img
                src={getFlagUrl(race.Circuit.Location.country)}
                alt={race.Circuit.Location.country}
                className="h-4 w-6 rounded-[4px] border border-[var(--border)] object-cover"
              />
              <span>Round {race.round}</span>
              <span>{getDateRange(sessions)}</span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
              {race.raceName}
            </h2>
            <p className="text-sm text-[var(--muted-foreground)]">
              {race.Circuit.circuitName}, {race.Circuit.Location.country}
            </p>
          </div>

          {isLiveWeekend ? (
            <StatusBadge label="Live weekend" tone="live" />
          ) : isFinished ? (
            <StatusBadge label="Completed" tone="muted" />
          ) : isNext ? (
            <StatusBadge label="Next round" tone="warning" />
          ) : null}
        </div>
      </div>

      <div className="divide-y divide-[var(--border)]">
        {sessions.map((session) => {
          const isSessionFinished = now > session.endTime;
          const isSessionLive = now >= session.startTime && now <= session.endTime;
          const isMainRace = session.id === "race";

          return (
            <div
              key={session.id}
              className={`grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center ${
                isSessionLive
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
                  {formatSessionMeta(session.startTime)}
                </div>
              </div>

              <div className="flex items-center gap-3 sm:justify-end">
                {isSessionLive ? (
                  <StatusBadge label="Live" tone="live" />
                ) : isSessionFinished ? (
                  <StatusBadge label="Done" tone="muted" />
                ) : isMainRace ? (
                  <StatusBadge label="Race" tone="default" />
                ) : null}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

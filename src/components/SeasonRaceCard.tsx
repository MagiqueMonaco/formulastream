"use client";

import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import { getCircuitTimezone } from "@/utils/timezones";
import { useEffect, useState } from "react";

export default function SeasonRaceCard({ race }: { race: F1Race }) {
    const { timezone, trackTimezone, setTrackTimezone } = useTimezone();
    const [mounted, setMounted] = useState(false);

    interface SessionDisplay {
        id: string;
        name: string;
        startTime: Date;
        endTime: Date;
    }

    // Parse sessions to standard array logic
    const sessions: SessionDisplay[] = [];
    const addSession = (id: string, name: string, dateStr?: string, timeStr?: string, durationMins: number = 60) => {
        if (dateStr && timeStr) {
            const startTime = new Date(`${dateStr}T${timeStr}`);
            const endTime = new Date(startTime.getTime() + durationMins * 60000);
            sessions.push({ id, name, startTime, endTime });
        }
    };

    addSession("fp1", "Practice 1", race.FirstPractice?.date, race.FirstPractice?.time);
    addSession("quali", "Qualifying", race.Qualifying?.date, race.Qualifying?.time);
    addSession("fp2", "Practice 2", race.SecondPractice?.date, race.SecondPractice?.time);
    addSession("sprintShootout", "Sprint Shootout", race.SprintShootout?.date, race.SprintShootout?.time, 45);
    addSession("sprint", "Sprint", race.Sprint?.date, race.Sprint?.time);
    addSession("fp3", "Practice 3", race.ThirdPractice?.date, race.ThirdPractice?.time);
    addSession("race", "Grand Prix", race.date, race.time, 120);

    sessions.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    // Track Time specific to this race
    const localTrackTimezone = getCircuitTimezone(race.Circuit.circuitId);

    useEffect(() => {
        setMounted(true);
    }, []);

    const now = new Date();

    return (
        <div className="glass-card rounded-xl overflow-hidden border border-white/5 bg-zinc-900/40 hover:bg-zinc-900/60 transition-all duration-300 shadow-md group">
            <div className="p-3 sm:p-4 flex flex-col lg:flex-row gap-4 items-start lg:items-center">
                {/* Race Info */}
                <div className="w-full lg:w-1/4 xl:w-1/5 shrink-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-red-500 font-bold text-[9px] tracking-widest uppercase bg-red-500/10 px-1.5 py-0.5 rounded">Rnd {race.round}</span>
                    </div>
                    <h2 className="text-lg font-black text-white tracking-tight leading-tight">{race.raceName}</h2>
                    <p className="text-[10px] font-medium text-zinc-400 mt-1 truncate">
                        {race.Circuit.circuitName}
                    </p>
                </div>

                {/* Sessions Grid */}
                <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 xl:flex xl:flex-row gap-2">
                    {sessions.map((session) => {
                        const isFinished = now > session.endTime;
                        const isLive = now >= session.startTime && now <= session.endTime;

                        return (
                            <div
                                key={session.id}
                                className={`p-2 rounded-md border flex-1 transition-all duration-300 flex flex-row items-center justify-between xl:flex-col xl:items-start xl:justify-center gap-1 ${isLive
                                    ? "bg-red-600/10 border-red-500/30"
                                    : isFinished
                                        ? "bg-zinc-950/40 border-transparent opacity-50 grayscale"
                                        : "bg-white/5 border-white/5"
                                    }`}
                            >
                                <div className="flex items-center gap-1.5">
                                    <h3 className={`font-bold text-[10px] uppercase tracking-wider ${isLive ? 'text-red-400' : isFinished ? 'text-zinc-500' : 'text-zinc-300'}`}>
                                        {session.name}
                                    </h3>
                                    {isLive && (
                                        <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                                    )}
                                </div>
                                <div className="text-right xl:text-left">
                                    <p className={`font-mono text-[11px] font-semibold uppercase ${isFinished ? 'text-zinc-500' : 'text-zinc-100'}`}>
                                        {mounted ? session.startTime.toLocaleString('en-US', {
                                            weekday: 'short',
                                            month: 'short',
                                            day: 'numeric',
                                            hour: 'numeric',
                                            minute: '2-digit',
                                            timeZone: timezone === 'track' ? localTrackTimezone : undefined
                                        }).replace(',', ' ') : '...'}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

"use client";

import { useState, useEffect } from "react";
import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import { getCircuitTimezone } from "@/utils/timezones";

interface SessionCountdownProps {
    race: F1Race;
}

interface SessionDisplay {
    id: string;
    name: string;
    startTime: Date;
    endTime: Date;
}

export default function SessionCountdown({ race }: SessionCountdownProps) {
    const [now, setNow] = useState<Date | null>(null);
    const { timezone, setTimezone, trackTimezone, setTrackTimezone } = useTimezone();

    useEffect(() => {
        setTrackTimezone(getCircuitTimezone(race.Circuit.circuitId));
        setNow(new Date());
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    if (!now) {
        {/* Initial render buffer to prevent hydration errors */ }
        return (
            <div className="glass-card rounded-2xl p-6 border border-white/5 bg-zinc-900/40 animate-pulse h-64">
                <div className="h-6 w-1/3 bg-white/10 rounded mb-4"></div>
                <div className="h-4 w-1/4 bg-white/10 rounded mb-8"></div>
                <div className="space-y-4">
                    <div className="h-12 w-full bg-white/5 rounded"></div>
                    <div className="h-12 w-full bg-white/5 rounded"></div>
                </div>
            </div>
        );
    }

    // Parse sessions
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

    // Sort sessions chronologically
    sessions.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    const formatCountdown = (targetTime: Date) => {
        const diff = targetTime.getTime() - now.getTime();
        if (diff <= 0) return "00:00:00";

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const parts = [];
        if (days > 0) parts.push(`${days}d`);
        parts.push(hours.toString().padStart(2, '0'));
        parts.push(minutes.toString().padStart(2, '0'));
        parts.push(seconds.toString().padStart(2, '0'));

        return parts.join(days > 0 ? ' ' : ':');
    };

    return (
        <div className="relative mb-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
                <div>
                    <h2 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
                        {race.raceName}
                        <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded-full text-zinc-300">Rnd {race.round}</span>
                    </h2>
                    <p className="text-zinc-400 font-medium text-xs mt-0.5">{race.Circuit.circuitName}</p>
                </div>

                {/* Time Toggle */}
                <div className="bg-zinc-950/80 backdrop-blur-md p-1 rounded-md border border-white/10 inline-flex shadow-lg shadow-black/40">
                    <button
                        onClick={() => setTimezone("track")}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "track"
                            ? "bg-white/10 text-white shadow-md relative z-10"
                            : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                            }`}
                    >
                        Track Time
                    </button>
                    <button
                        onClick={() => setTimezone("local")}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "local"
                            ? "bg-white/10 text-white shadow-md relative z-10"
                            : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                            }`}
                    >
                        Local Time
                    </button>
                </div>
            </div>

            <div className="flex flex-col gap-2">
                {sessions.map((session) => {
                    const isFinished = now > session.endTime;
                    const isLive = now >= session.startTime && now <= session.endTime;
                    const isUpcoming = now < session.startTime;

                    return (
                        <div
                            key={session.id}
                            className={`px-4 py-2 rounded-lg border transition-all duration-300 flex items-center justify-between gap-4 ${isLive
                                ? "bg-red-600/10 border-red-500/30 shadow-[0_0_10px_rgba(225,6,0,0.1)]"
                                : isFinished
                                    ? "bg-zinc-950/50 border-white/5 opacity-50 grayscale"
                                    : "bg-white/5 border-white/10 hover:bg-white/10"
                                }`}
                        >
                            <div className="flex items-center gap-3 w-1/3 min-w-[120px]">
                                <h3 className={`font-bold text-sm ${isLive ? 'text-red-400' : isFinished ? 'text-zinc-500' : 'text-zinc-200'}`}>
                                    {session.name}
                                </h3>

                                {isLive && (
                                    <span className="hidden sm:flex items-center text-[8px] font-black uppercase tracking-widest text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded">
                                        <span className="w-1 h-1 bg-red-500 rounded-full animate-pulse mr-1"></span>
                                        Live
                                    </span>
                                )}
                            </div>

                            <div className="flex-1 flex justify-center text-center">
                                {isUpcoming && (
                                    <div className="hidden sm:block">
                                        <p className="font-mono text-sm font-bold text-white tracking-widest tabular-nums leading-none whitespace-nowrap">
                                            {formatCountdown(session.startTime)}
                                        </p>
                                    </div>
                                )}
                                {isFinished && (
                                    <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded hidden sm:inline-block">
                                        Finished
                                    </span>
                                )}
                            </div>

                            <div className="text-right w-1/3 min-w-[100px]">
                                <p className={`text-xs font-medium uppercase ${isFinished ? 'text-zinc-600' : 'text-zinc-400'}`}>
                                    {session.startTime.toLocaleString('en-US', {
                                        weekday: 'short',
                                        month: 'short',
                                        day: 'numeric',
                                        hour: 'numeric',
                                        minute: '2-digit',
                                        timeZone: timezone === 'track' ? trackTimezone : undefined
                                    }).replace(',', ' ')}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

"use client";

import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import { getCircuitTimezone } from "@/utils/timezones";
import { useEffect, useState } from "react";
import { getFlagUrl } from "@/utils/countryFlags";
import { getCircuitMapUrl } from "@/utils/circuitMaps";

export default function SeasonRaceCard({ race, isNext = false }: { race: F1Race, isNext?: boolean }) {
    const { timezone } = useTimezone();
    const [mounted, setMounted] = useState(false);

    interface SessionDisplay {
        id: string;
        name: string;
        shortName: string;
        startTime: Date;
        endTime: Date;
    }

    const sessions: SessionDisplay[] = [];
    const addSession = (id: string, name: string, shortName: string, dateStr?: string, timeStr?: string, durationMins: number = 60) => {
        if (dateStr && timeStr) {
            const startTime = new Date(`${dateStr}T${timeStr}`);
            const endTime = new Date(startTime.getTime() + durationMins * 60000);
            sessions.push({ id, name, shortName, startTime, endTime });
        }
    };

    addSession("fp1", "Practice 1", "FP1", race.FirstPractice?.date, race.FirstPractice?.time);
    addSession("quali", "Qualifying", "Q", race.Qualifying?.date, race.Qualifying?.time);
    addSession("fp2", "Practice 2", "FP2", race.SecondPractice?.date, race.SecondPractice?.time);
    addSession("sprintShootout", "Sprint Shootout", "SQ", race.SprintShootout?.date, race.SprintShootout?.time, 45);
    addSession("sprint", "Sprint", "SPR", race.Sprint?.date, race.Sprint?.time);
    addSession("fp3", "Practice 3", "FP3", race.ThirdPractice?.date, race.ThirdPractice?.time);
    addSession("race", "Grand Prix", "RACE", race.date, race.time, 120);

    sessions.sort((a, b) => a.startTime.getTime() - b.startTime.getTime());

    const localTrackTimezone = getCircuitTimezone(race.Circuit.circuitId);

    useEffect(() => {
        setMounted(true);
    }, []);

    const now = new Date();
    const raceDate = new Date(`${race.date}T${race.time}`);
    const isFinished = now > new Date(raceDate.getTime() + 120 * 60000);

    // Check if the race weekend is currently active
    const firstSession = sessions[0]?.startTime;
    const lastSession = sessions[sessions.length - 1]?.endTime;
    const isLiveWeekend = firstSession && lastSession && now >= firstSession && now <= lastSession;

    // Compact date ranges
    let dateRange = "";
    if (sessions.length > 0) {
        const first = sessions[0].startTime;
        const last = sessions[sessions.length - 1].startTime;
        const firstMonth = first.toLocaleString('en-US', { month: 'short' });
        const lastMonth = last.toLocaleString('en-US', { month: 'short' });
        const firstDay = first.getDate();
        const lastDay = last.getDate();

        if (firstMonth === lastMonth) {
            dateRange = `${firstMonth} ${firstDay}-${lastDay}`;
        } else {
            dateRange = `${firstMonth} ${firstDay} - ${lastMonth} ${lastDay}`;
        }
    }

    return (
        <div className={`relative flex flex-col rounded-xl overflow-hidden border transition-all duration-300 ${isNext ? 'bg-zinc-900 border-red-500/30' : 'bg-zinc-900/40 border-white/5 hover:border-white/15'}`}>
            {/* Header Area */}
            <div className={`p-4 border-b ${isNext ? 'border-red-500/20 bg-red-600/5' : 'border-white/5 bg-zinc-950/40'} flex items-center justify-between`}>
                <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-5.5 rounded overflow-hidden shrink-0 border border-white/10 shadow-sm">
                        <img src={getFlagUrl(race.Circuit.Location.country)} alt={race.Circuit.Location.country} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                        <h2 className="text-base font-black text-white truncate leading-tight group-hover:text-red-400 transition-colors">
                            {race.raceName.replace('Grand Prix', 'GP')}
                        </h2>
                        <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-zinc-500 tracking-wider mt-0.5">
                            <span className="shrink-0">RND {race.round}</span>
                            <span className="w-1 h-1 rounded-full bg-zinc-700 shrink-0"></span>
                            <span className="truncate">{dateRange}</span>
                        </div>
                    </div>
                </div>

                {/* Status Badges */}
                <div className="shrink-0 flex flex-col items-end">
                    {isLiveWeekend && (
                        <span className="flex items-center text-[9px] font-black uppercase tracking-widest text-red-500 bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20 mb-1">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse mr-1.5"></span>
                            Live
                        </span>
                    )}
                    {isFinished && !isLiveWeekend && (
                        <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded">
                            Done
                        </span>
                    )}
                </div>
            </div>

            {/* Compact Sessions List */}
            <div className="p-2 flex-1 flex flex-col gap-0.5">
                {sessions.map((session) => {
                    const isSessionFinished = now > session.endTime;
                    const isSessionLive = now >= session.startTime && now <= session.endTime;
                    const isMainRace = session.id === 'race';

                    return (
                        <div
                            key={session.id}
                            className={`flex items-center justify-between px-3 py-2 rounded-lg transition-colors text-xs ${isSessionLive
                                ? "bg-red-600/10 shadow-[inset_2px_0_0_0_rgb(220,38,38)]"
                                : isSessionFinished
                                    ? "opacity-50 grayscale hover:bg-white/5 hover:opacity-100 transition-opacity"
                                    : isMainRace
                                        ? "bg-white/5 font-semibold"
                                        : "hover:bg-white/5"
                                }`}
                        >
                            <div className="flex items-center gap-2">
                                <span className={`w-8 font-black uppercase tracking-wider ${isSessionLive ? 'text-red-400' : isMainRace ? 'text-white' : 'text-zinc-400'}`}>
                                    {session.shortName}
                                </span>
                                <span className={`font-medium ${isSessionFinished ? 'text-zinc-500' : 'text-zinc-300'}`}>
                                    {mounted ? session.startTime.toLocaleString('en-US', {
                                        weekday: 'short',
                                    }) : '...'}
                                </span>
                            </div>

                            <span className={`font-mono font-bold tracking-tight ${isSessionLive ? 'text-red-300' : isMainRace && !isSessionFinished ? 'text-white' : isSessionFinished ? 'text-zinc-600' : 'text-zinc-300'}`}>
                                {mounted ? session.startTime.toLocaleString('en-US', {
                                    hour: 'numeric',
                                    minute: '2-digit',
                                    timeZone: timezone === 'track' ? localTrackTimezone : undefined
                                }) : '...'}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

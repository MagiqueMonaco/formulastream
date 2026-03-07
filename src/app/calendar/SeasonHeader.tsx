"use client";

import { useTimezone } from "@/context/TimeContext";

interface SeasonHeaderProps {
    totalRaces: number;
    season: string;
}

export default function SeasonHeader({ totalRaces, season }: SeasonHeaderProps) {
    const { timezone, setTimezone } = useTimezone();

    return (
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/10 pb-6 mb-8 gap-4">
            <div>
                <span className="text-red-600 text-[10px] font-black tracking-[0.3em] uppercase mb-2 block">Official Calendar</span>
                <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                    {season} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">SEASON</span>
                </h1>
                <p className="text-sm font-medium text-zinc-400 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full border-2 border-red-600"></span>
                    {totalRaces} Grands Prix scheduled
                </p>
            </div>

            <div className="bg-zinc-950/80 backdrop-blur-md p-1.5 rounded-xl border border-white/10 inline-flex shadow-lg shadow-black/40">
                <button
                    onClick={() => setTimezone("track")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "track"
                        ? "bg-white/10 text-white shadow-md relative z-10"
                        : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                        }`}
                >
                    Track Time
                </button>
                <button
                    onClick={() => setTimezone("local")}
                    className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "local"
                        ? "bg-white/10 text-white shadow-md relative z-10"
                        : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                        }`}
                >
                    Local Time
                </button>
            </div>
        </div>
    );
}

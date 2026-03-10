"use client";

import { useState } from "react";
import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import SeasonRaceCard from "@/components/SeasonRaceCard";

export default function CalendarClientView({ races }: { races: F1Race[] }) {
    const { timezone, setTimezone } = useTimezone();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredRaces = races.filter(race => {
        const query = searchQuery.toLowerCase();
        return (
            race.raceName.toLowerCase().includes(query) ||
            race.Circuit.circuitName.toLowerCase().includes(query) ||
            race.Circuit.Location.country.toLowerCase().includes(query)
        );
    });

    const now = new Date();
    // Find the next upcoming race to potentially highlight or scroll to
    const upcomingRaceIndex = races.findIndex(r => new Date(`${r.date}T${r.time}`) > now);

    return (
        <div className="flex flex-col space-y-6 mb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Compact Top Bar Header */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center glass p-4 rounded-2xl border border-white/10 bg-zinc-950/80 sticky top-4 z-40 backdrop-blur-xl shadow-lg">
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center border border-red-500/20 shrink-0">
                        <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white tracking-tight leading-none">
                            {races[0]?.season} Calendar
                        </h1>
                        <p className="text-xs text-zinc-400 font-medium">
                            {filteredRaces.length} / {races.length} Events
                        </p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                    <div className="relative w-full sm:w-64">
                        <input
                            type="text"
                            placeholder="Search races..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-zinc-900/50 border border-white/10 rounded-lg py-2 px-3 pl-9 text-xs text-white focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all placeholder:text-zinc-600"
                        />
                        <svg className="w-3.5 h-3.5 absolute left-3 top-2.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    <div className="bg-zinc-900/80 p-1 rounded-lg border border-white/10 flex shrink-0">
                        <button
                            onClick={() => setTimezone("track")}
                            className={`px-3 py-1.5 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "track"
                                ? "bg-white/10 text-white shadow-sm"
                                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                }`}
                        >
                            Track Time
                        </button>
                        <button
                            onClick={() => setTimezone("local")}
                            className={`px-3 py-1.5 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "local"
                                ? "bg-white/10 text-white shadow-sm"
                                : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                }`}
                        >
                            Local Time
                        </button>
                    </div>
                </div>
            </div>

            {/* Dense Grid Layout */}
            {filteredRaces.length === 0 ? (
                <div className="glass rounded-2xl p-12 text-center border-dashed border-white/10 mt-8">
                    <p className="text-zinc-500 font-medium">No races found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {filteredRaces.map((race, index) => {
                        const isNext = index === upcomingRaceIndex;
                        return (
                            <SeasonRaceCard key={race.round} race={race} isNext={isNext} />
                        );
                    })}
                </div>
            )}
        </div>
    );
}

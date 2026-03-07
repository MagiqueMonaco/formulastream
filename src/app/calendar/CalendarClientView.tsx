"use client";

import { useState } from "react";
import { F1Race } from "@/services/f1";
import { useTimezone } from "@/context/TimeContext";
import { getFlagUrl } from "@/utils/countryFlags";
import { getCircuitMapUrl } from "@/utils/circuitMaps";
import SeasonRaceCard from "@/components/SeasonRaceCard";

export default function CalendarClientView({ races }: { races: F1Race[] }) {
    const { timezone, setTimezone } = useTimezone();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedRaceId, setSelectedRaceId] = useState<string>(races.length > 0 ? races[0].round : "");

    // Filter logic
    const filteredRaces = races.filter(race => {
        const query = searchQuery.toLowerCase();
        return (
            race.raceName.toLowerCase().includes(query) ||
            race.Circuit.circuitName.toLowerCase().includes(query) ||
            race.Circuit.Location.country.toLowerCase().includes(query)
        );
    });

    const activeRace = races.find(r => r.round === selectedRaceId) || races[0];

    return (
        <div className="flex flex-col lg:flex-row gap-6 min-h-[75vh]">
            {/* Left Sidebar - Scrollable Search & List */}
            <div className="w-full lg:w-96 flex-shrink-0 flex flex-col glass-card rounded-2xl border border-white/5 bg-zinc-950/50 overflow-hidden h-full max-h-[85vh]">
                <div className="p-4 border-b border-white/10 bg-zinc-950/80 sticky top-0 z-10">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-black text-white tracking-tight">Schedule</h2>
                        <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded-full">{filteredRaces.length} / {races.length}</span>
                    </div>

                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search race, circuit, country..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-zinc-900 border border-white/10 rounded-xl py-2.5 px-4 pl-10 text-sm text-white focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all placeholder:text-zinc-600"
                        />
                        <svg className="w-4 h-4 absolute left-3.5 top-3 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
                    {filteredRaces.length === 0 ? (
                        <div className="text-center py-10">
                            <p className="text-zinc-500 text-sm font-medium">No races found matching your search.</p>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredRaces.map((race) => {
                                const isSelected = selectedRaceId === race.round;
                                return (
                                    <button
                                        key={race.round}
                                        onClick={() => setSelectedRaceId(race.round)}
                                        className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center gap-3 ${isSelected ? 'bg-red-600/10 border-red-500/30 shadow-[inset_0_0_20px_rgba(225,6,0,0.1)] border' : 'bg-transparent border border-transparent hover:bg-white/5'}`}
                                    >
                                        <div className="w-8 shrink-0 flex flex-col items-center">
                                            <span className={`text-[9px] uppercase font-black mb-1 ${isSelected ? 'text-red-500' : 'text-zinc-500'}`}>RND</span>
                                            <span className={`text-sm font-black ${isSelected ? 'text-white' : 'text-zinc-400'}`}>{race.round}</span>
                                        </div>
                                        <div className="w-6 h-4 shrink-0 rounded-[2px] overflow-hidden bg-zinc-800 shadow-sm">
                                            <img src={getFlagUrl(race.Circuit.Location.country)} alt={race.Circuit.Location.country} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className={`text-sm font-bold truncate ${isSelected ? 'text-white' : 'text-zinc-300'}`}>{race.raceName.replace('Grand Prix', 'GP')}</p>
                                            <p className="text-[10px] text-zinc-500 font-medium truncate">{race.date}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Right Main Content Panel */}
            {activeRace && (
                <div className="flex-1 flex flex-col space-y-6">
                    <div className="glass-card rounded-2xl p-6 border border-white/5 bg-zinc-950/40 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[80px] pointer-events-none"></div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-5 rounded-[2px] overflow-hidden bg-zinc-800 shadow-sm border border-white/10">
                                    <img src={getFlagUrl(activeRace.Circuit.Location.country)} alt={activeRace.Circuit.Location.country} className="w-full h-full object-cover" />
                                </div>
                                <span className="text-red-600 text-[10px] font-black tracking-[0.3em] uppercase block">Official Calendar</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-2">
                                {activeRace.season} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400">SEASON</span>
                            </h1>
                            <div className="flex flex-col gap-1">
                                <p className="text-sm font-medium text-white flex items-center gap-2">
                                    <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                    {activeRace.Circuit.circuitName}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-2 pl-6 text-[10px] text-zinc-400 font-mono">
                                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5 uppercase tracking-wider text-zinc-300">Locality: {activeRace.Circuit.Location.locality}</span>
                                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5 uppercase tracking-wider text-zinc-300">Lat: {activeRace.Circuit.Location.lat}</span>
                                    <span className="bg-white/5 px-2 py-1 rounded border border-white/5 uppercase tracking-wider text-zinc-300">Long: {activeRace.Circuit.Location.long}</span>
                                    <a href={activeRace.Circuit.url} target="_blank" rel="noopener noreferrer" className="bg-red-500/10 px-2 py-1 rounded border border-red-500/20 hover:bg-red-500/20 transition-colors text-red-400 uppercase tracking-wider flex items-center gap-1">
                                        Wikipedia Preview
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-950/80 backdrop-blur-md p-1.5 rounded-xl border border-white/10 inline-flex shadow-lg shadow-black/40 relative z-10 w-full md:w-auto overflow-x-auto">
                            <button
                                onClick={() => setTimezone("track")}
                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${timezone === "track"
                                    ? "bg-white/10 text-white shadow-md relative z-10"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                    }`}
                            >
                                Track Time
                            </button>
                            <button
                                onClick={() => setTimezone("local")}
                                className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap ${timezone === "local"
                                    ? "bg-white/10 text-white shadow-md relative z-10"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                    }`}
                            >
                                Local Time
                            </button>
                        </div>
                    </div>

                    {/* Circuit Details Map View if we have one */}
                    <div className="flex flex-col xl:flex-row gap-6">
                        <div className="flex-1 min-w-0">
                            <SeasonRaceCard race={activeRace} />
                        </div>
                    </div>

                    {getCircuitMapUrl(activeRace.Circuit.circuitId) && (
                        <div className="glass-card rounded-xl border border-white/5 bg-zinc-900/40 p-6 flex flex-col justify-center items-center min-h-[300px]">
                            <img
                                src={getCircuitMapUrl(activeRace.Circuit.circuitId) as string}
                                alt={`${activeRace.Circuit.circuitName} Track Layout`}
                                className="w-full max-w-2xl h-auto object-contain opacity-90 drop-shadow-2xl"
                            />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

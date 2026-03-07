"use client";

import { useState, useEffect } from "react";
import StreamCard from "@/components/StreamCard";
import { PpvStream } from "@/types/ppv";

interface StreamsListProps {
    f1Streams: PpvStream[];
}

export default function StreamsList({ f1Streams }: StreamsListProps) {
    const [timezone, setTimezone] = useState<"utc" | "local">("utc");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div>
            {/* View Controls */}
            {f1Streams.length > 0 && (
                <div className="flex justify-end mb-6">
                    <div className="bg-zinc-900/80 backdrop-blur-md p-1 rounded-xl border border-white/5 inline-flex shadow-lg shadow-black/20">
                        <button
                            onClick={() => setTimezone("utc")}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "utc"
                                    ? "bg-white/10 text-white shadow-md"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                }`}
                        >
                            UTC Time
                        </button>
                        <button
                            onClick={() => setTimezone("local")}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${timezone === "local"
                                    ? "bg-white/10 text-white shadow-md"
                                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/5"
                                }`}
                        >
                            Local Time
                        </button>
                    </div>
                </div>
            )}

            {/* Streams Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {f1Streams.map((stream) => (
                    <StreamCard
                        key={stream.id}
                        stream={stream}
                        timezone={mounted ? timezone : "utc"}
                    />
                ))}
            </div>
        </div>
    );
}

"use client";

import { useState, useEffect } from "react";
import StreamCard from "@/components/StreamCard";
import { PpvStream } from "@/types/ppv";
import { useTimezone } from "@/context/TimeContext";

interface StreamsListProps {
    f1Streams: PpvStream[];
}

export default function StreamsList({ f1Streams }: StreamsListProps) {
    const { timezone, trackTimezone } = useTimezone();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <div>
            {/* Streams Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mt-4">
                {f1Streams.map((stream) => (
                    <StreamCard
                        key={stream.id}
                        stream={stream}
                        timezone={mounted ? timezone : "track"}
                        trackTimezone={trackTimezone}
                    />
                ))}
            </div>
        </div>
    );
}

"use client";

import { useEffect, useState } from "react";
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
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {f1Streams.map((stream) => (
        <StreamCard
          key={stream.id}
          stream={stream}
          timezone={mounted ? timezone : "track"}
          trackTimezone={trackTimezone}
        />
      ))}
    </div>
  );
}

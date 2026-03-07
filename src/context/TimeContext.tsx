"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Timezone = "track" | "local";

interface TimeContextType {
    timezone: Timezone;
    setTimezone: (tz: Timezone) => void;
    trackTimezone: string;
    setTrackTimezone: (tz: string) => void;
}

const TimeContext = createContext<TimeContextType | undefined>(undefined);

export function TimeProvider({ children }: { children: ReactNode }) {
    const [timezone, setTimezoneState] = useState<Timezone>("track");
    const [trackTimezone, setTrackTimezone] = useState<string>("UTC");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        // Clear old local storage key
        localStorage.removeItem("f1-timezone");
        const saved = localStorage.getItem("f1-selected-timezone");
        if (saved === "track" || saved === "local") {
            setTimezoneState(saved);
        }
    }, []);

    const setTimezone = (tz: Timezone) => {
        setTimezoneState(tz);
        localStorage.setItem("f1-selected-timezone", tz);
    };

    // Return default context on server, hydrated context on client
    return (
        <TimeContext.Provider value={{
            timezone: mounted ? timezone : "track",
            setTimezone,
            trackTimezone,
            setTrackTimezone
        }}>
            {children}
        </TimeContext.Provider>
    );
}

export function useTimezone() {
    const context = useContext(TimeContext);
    if (context === undefined) {
        throw new Error("useTimezone must be used within a TimeProvider");
    }
    return context;
}

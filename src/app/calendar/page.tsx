import { getCurrentSeason } from "@/services/f1";
import CalendarClientView from "./CalendarClientView";

export default async function SeasonPage() {
    const races = await getCurrentSeason();

    if (!races || races.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-32 min-h-[60vh]">
                <div className="glass p-10 rounded-3xl max-w-lg text-center border-red-900/40 bg-zinc-950/80 shadow-[0_0_50px_rgba(225,6,0,0.1)]">
                    <h2 className="text-3xl font-black text-white mb-3 tracking-tight">API Offline</h2>
                    <p className="text-zinc-400 font-medium text-lg">Failed to retrieve season standings.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pb-24">
            <CalendarClientView races={races} />
        </div>
    );
}

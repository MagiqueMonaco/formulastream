import { PpvStream } from '../types/ppv';
import Link from 'next/link';

interface StreamCardProps {
    stream: PpvStream;
    timezone?: 'local' | 'utc' | 'track';
    trackTimezone?: string;
}

export default function StreamCard({ stream, timezone = 'utc', trackTimezone = 'UTC' }: StreamCardProps) {
    const isLive = stream.always_live === 1 || (Date.now() / 1000 >= stream.starts_at && Date.now() / 1000 <= stream.ends_at);
    const streamUrl = `/${encodeURIComponent(stream.category_name)}/${stream.uri_name}`;

    // Format time
    const startDate = new Date(stream.starts_at * 1000);
    const timeOptions: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: timezone === 'utc' ? 'UTC' : timezone === 'track' ? trackTimezone : undefined,
    };
    const timeString = startDate.toLocaleTimeString('en-US', timeOptions) + (timezone === 'utc' ? ' UTC' : timezone === 'track' ? ' Track' : '');
    const isSoon = !isLive && (stream.starts_at - (Date.now() / 1000)) < 3600; // starts in less than an hour

    return (
        <Link href={streamUrl} className="group block h-full">
            <div className="glass-card flex flex-col h-full rounded-2xl overflow-hidden border border-white/5 bg-zinc-900/40 transition-all duration-300 relative">

                {/* Active Hover Glow */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-red-600/30 to-transparent opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 pointer-events-none"></div>

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black z-10">
                    <img
                        src={stream.poster}
                        alt={stream.name}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                        loading="lazy"
                    />
                    {/* Dark gradient overlay for typography readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>

                    {/* Top Status Indicators */}
                    <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                        {isLive ? (
                            <div className="flex items-center bg-red-600 text-white text-[11px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-sm shadow-xl drop-shadow-[0_0_10px_rgba(225,6,0,0.8)]">
                                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-2"></span>
                                LIVE
                            </div>
                        ) : isSoon ? (
                            <div className="bg-orange-500 text-white text-[11px] uppercase tracking-wider font-extrabold px-3 py-1.5 rounded-sm shadow-lg">
                                STARTING SOON
                            </div>
                        ) : (
                            <div className="bg-zinc-800/90 backdrop-blur-md text-zinc-300 text-[11px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-sm shadow-lg border border-white/10">
                                UPCOMING
                            </div>
                        )}
                        {stream.always_live === 1 && (
                            <div className="bg-zinc-900/90 backdrop-blur-md text-red-500 border border-red-500/30 text-[11px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-sm shadow-lg">
                                24/7
                            </div>
                        )}
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-zinc-950/50 to-zinc-950/90">
                    <div className="mb-3">
                        <span className="text-red-500 text-xs font-bold tracking-widest uppercase mb-1 block">
                            {stream.category_name}
                        </span>
                        <h3 className="font-bold text-zinc-100 text-[17px] leading-snug group-hover:text-red-400 transition-colors line-clamp-2">
                            {stream.name}
                        </h3>
                    </div>

                    <div className="mt-auto pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-y-2">
                        <div className="flex items-center text-sm font-medium text-zinc-400">
                            <svg className="w-4 h-4 mr-1.5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {timeString}
                        </div>
                        {stream.tag && (
                            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 bg-zinc-800/80 px-2 py-1 rounded-sm border border-white/10">
                                {stream.tag}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
}

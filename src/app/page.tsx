import { getStreams } from '@/services/ppv';
import { getNextRace } from '@/services/f1';
import StreamsList from '@/components/StreamsList';
import SessionCountdown from '@/components/SessionCountdown';
import Link from 'next/link';

export default async function Home() {
  const [data, nextRace] = await Promise.all([
    getStreams(),
    getNextRace()
  ]);

  if (!data || !data.success) {
    return (
      <div className="flex flex-col items-center justify-center py-32 min-h-[60vh]">
        <div className="glass p-10 rounded-3xl max-w-lg text-center border-red-900/40 bg-zinc-950/80 shadow-[0_0_50px_rgba(225,6,0,0.1)]">
          <svg className="w-20 h-20 text-red-600 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(225,6,0,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-3xl font-black text-white mb-3 tracking-tight">System Offline</h2>
          <p className="text-zinc-400 font-medium text-lg">Connection lost. Please verify your connection or try again shortly.</p>
        </div>
      </div>
    );
  }

  // Filter for Motorsport/Formula 1 streams
  const formulaCategory = data.streams.find((cat) =>
    cat.category.toLowerCase().includes('motorsport') ||
    cat.category.toLowerCase().includes('formula') ||
    cat.category.toLowerCase().includes('f1') ||
    cat.streams.some(s => s.name.toLowerCase().includes('formula') || s.name.toLowerCase().includes('f1'))
  );

  // Filter individual streams just in case the category has more than F1
  let f1Streams = formulaCategory ? formulaCategory.streams : [];

  if (formulaCategory && formulaCategory.category.toLowerCase() === 'motorsport') {
    const specificF1 = f1Streams.filter(s =>
      s.name.toLowerCase().includes('formula') ||
      s.name.toLowerCase().includes('f1') ||
      s.name.toLowerCase().includes('prix') ||
      s.name.toLowerCase().includes('qualifying') ||
      s.name.toLowerCase().includes('practice')
    );
    if (specificF1.length > 0) {
      f1Streams = specificF1;
    }
  }

  // Find active stream or fall back to default
  const activeStream = f1Streams.find(s => s.always_live === 1 || (Date.now() / 1000 >= s.starts_at && Date.now() / 1000 <= s.ends_at));
  const watchLiveHref = activeStream ? `/${encodeURIComponent(activeStream.category_name)}/${activeStream.uri_name}` : "#live-events";

  return (
    <div className="space-y-16 pb-24">
      {/* Hero Section */}
      <section className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-zinc-950 p-6 md:p-8 lg:p-12 mb-10 shadow-[0_20px_60px_-15px_rgba(225,6,0,0.15)] group">
        {/* Background Images & Textures */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540747913346-19e32fc3e629?q=80&w=2690&auto=format&fit=crop')] opacity-[0.03] bg-cover bg-center mix-blend-screen group-hover:scale-105 transition-transform duration-1000"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent"></div>
        <div className="absolute inset-y-0 right-0 w-2/3 bg-gradient-to-l from-zinc-950 via-zinc-950/20 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

        <div className="relative z-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-end">
          <div className="flex-1 max-w-2xl w-full">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-500 text-[11px] font-black uppercase tracking-widest mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(225,6,0,0.2)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
              </span>
              Live Broadcast
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-4 leading-[0.9]">
              THE PINNACLE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-400 italic pr-4">
                OF MOTORSPORT
              </span>
            </h1>

            <p className="text-sm md:text-base text-zinc-400 mb-6 max-w-lg leading-relaxed font-medium">
              Find external sources and PPV broadcasts for every Grand Prix, Qualifying, and Practice session. The paddock awaits.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href={watchLiveHref} className="px-5 py-3 rounded-xl bg-gradient-to-br from-red-600 to-red-700 text-white text-sm font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(225,6,0,0.3)] hover:shadow-[0_0_40px_rgba(225,6,0,0.5)] hover:scale-105 border border-red-500/50 flex items-center gap-2 group/btn">
                Watch Live
                <svg className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <a href="https://www.formula1.com/en/racing/2026.html" target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-xl glass hover:bg-white/10 text-white text-sm font-bold uppercase tracking-widest transition-all flex items-center gap-2">
                Race Calendar
                <svg className="w-4 h-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>

          {/* Embedded Session Countdown */}
          {nextRace && (
            <div className="w-full lg:w-[450px] xl:w-[500px] flex-shrink-0">
              <div className="glass-card rounded-2xl p-4 md:p-6 border border-white/10 bg-zinc-950/60 backdrop-blur-xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/20 rounded-full blur-[60px] pointer-events-none mix-blend-screen"></div>
                <SessionCountdown race={nextRace} />
              </div>
            </div>
          )}
        </div>

        {/* Decorative Grid Lines */}
        <div className="absolute right-0 bottom-0 top-0 w-[40%] pointer-events-none overflow-hidden hidden lg:block opacity-20">
          <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-100px]"></div>
          <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-red-500/40 to-transparent transform -skew-x-12 translate-x-[-200px]"></div>
          <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-300px]"></div>
        </div>
      </section>

      {/* Streams Grid Header */}
      <section id="live-events" className="scroll-mt-32">
        <div className="flex items-end justify-between mb-8 pb-4 border-b border-white/10 relative">
          <div className="absolute bottom-0 left-0 w-32 h-0.5 bg-gradient-to-r from-red-600 to-transparent"></div>
          <div>
            <span className="text-red-600 text-[10px] font-black tracking-[0.3em] uppercase mb-1 block">Live Events</span>
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
              FORMULA 1 RACES
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-zinc-500 text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full border-2 border-red-600"></span>
            {f1Streams.length} Active Sessions
          </div>
        </div>

        <StreamsList f1Streams={f1Streams} />

        {f1Streams.length === 0 && (
          <div className="glass rounded-3xl p-16 text-center border-dashed border-white/10 flex flex-col items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
            <svg className="w-16 h-16 text-zinc-600 mb-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="text-2xl font-black text-white tracking-tight mb-2 relative z-10">No Active Sessions</h3>
            <p className="text-zinc-500 font-medium max-w-sm relative z-10">There are currently no live Formula 1 events. Check the calendar for upcoming Grand Prix weekends.</p>
          </div>
        )}
      </section>
    </div>
  );
}

import { getStreams } from '@/services/ppv';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ShareButton from '@/components/ShareButton';
interface StreamPageProps {
    params: Promise<{
        category: string;
        uri_name: string[];
    }>;
}

export default async function StreamPage({ params }: StreamPageProps) {
    const resolvedParams = await params;
    const decodedCategory = decodeURIComponent(resolvedParams.category);
    const uriName = resolvedParams.uri_name.join('/');

    const data = await getStreams();

    if (!data || !data.success) {
        return (
            <div className="flex flex-col items-center justify-center py-32 min-h-[60vh]">
                <div className="glass p-10 rounded-3xl max-w-lg text-center border-red-900/40 bg-zinc-950/80 shadow-[0_0_50px_rgba(225,6,0,0.1)]">
                    <svg className="w-20 h-20 text-red-600 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(225,6,0,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <h2 className="text-3xl font-black text-white mb-3 tracking-tight">Signal Interrupted</h2>
                    <p className="text-zinc-400 font-medium text-lg mb-8">Failed to establish connection with broadcast servers.</p>
                    <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-bold uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(225,6,0,0.3)]">
                        Return to Paddock
                    </Link>
                </div>
            </div>
        );
    }

    // Find the specific category and stream
    const categoryData = data.streams.find(
        (cat) => cat.category.toLowerCase() === decodedCategory.toLowerCase()
    );

    if (!categoryData) {
        notFound();
    }

    const stream = categoryData.streams.find((s) => s.uri_name === uriName);

    if (!stream) {
        notFound();
    }

    const isLive = stream.always_live === 1 || (Date.now() / 1000 >= stream.starts_at && Date.now() / 1000 <= stream.ends_at);
    const isSoon = !isLive && (stream.starts_at - (Date.now() / 1000)) < 3600;

    return (
        <div className="max-w-7xl mx-auto pb-20 pt-4">
            {/* Precision Breadcrumb */}
            <nav className="flex items-center text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-8" aria-label="Breadcrumb">
                <Link href="/" className="hover:text-white transition-colors flex items-center gap-2">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    Home
                </Link>
                <span className="mx-3 text-zinc-700">/</span>
                <span className="text-red-500">{stream.category_name}</span>
                <span className="mx-3 text-zinc-700">/</span>
                <span className="text-zinc-300 truncate max-w-[200px] md:max-w-md">{stream.name}</span>
            </nav>

            {/* Main Broadcast Area */}
            <div className="bg-zinc-950 border border-white/5 rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] relative group/player">

                {/* Decorative Grid Lines overlaying the dark borders */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>
                <div className="absolute top-0 left-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>

                {/* 16:9 Player Container */}
                <div className="aspect-[16/9] w-full bg-[#050505] relative outline-none ring-0">
                    {stream.iframe ? (
                        stream.iframe.trim().startsWith('<iframe') ? (
                            <div
                                className="w-full h-full absolute inset-0 z-10"
                                dangerouslySetInnerHTML={{
                                    __html: stream.iframe.includes('allow=')
                                        ? stream.iframe.replace(/allow=(["'])(.*?)\1/, 'allow=$1autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback; $2$1')
                                        : stream.iframe.replace('<iframe', '<iframe allow="autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback"')
                                }}
                            />
                        ) : (
                            <iframe
                                src={stream.iframe}
                                className="w-full h-full absolute inset-0 border-0 z-10"
                                allowFullScreen
                                scrolling="no"
                                allow="autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback"
                            />
                        )
                    ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden">
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                            <img src={stream.poster} alt={stream.name} className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl scale-110" />

                            <div className="relative z-20 flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full bg-zinc-900/80 border-2 border-dashed border-red-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(225,6,0,0.2)]">
                                    <svg className="w-10 h-10 text-red-500 animate-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>

                                {isLive ? (
                                    <span className="text-white text-sm font-bold tracking-widest uppercase bg-red-600/20 px-6 py-3 rounded-xl border border-red-500/30 flex items-center">
                                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping mr-3"></span>
                                        Awaiting Broadcast Signal...
                                    </span>
                                ) : (
                                    <div className="text-center">
                                        <span className="block text-red-500 text-xs font-black tracking-[0.2em] uppercase mb-2">Next Session</span>
                                        <span className="text-white text-xl font-bold bg-zinc-900/80 px-8 py-4 rounded-2xl border border-white/10 inline-block shadow-2xl">
                                            {new Date(stream.starts_at * 1000).toLocaleString(undefined, {
                                                weekday: 'long',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: 'numeric',
                                                minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Stream Meta Section */}
                <div className="p-8 md:p-10 relative bg-gradient-to-br from-zinc-900 to-zinc-950">
                    <div className="absolute top-0 right-10 w-64 h-32 bg-red-600/5 rounded-full blur-[80px] pointer-events-none"></div>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-4 relative z-10">
                        <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-3 mb-4">
                                {isLive ? (
                                    <div className="flex items-center bg-red-600 text-white text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-sm shadow-[0_0_15px_rgba(225,6,0,0.5)]">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse mr-2"></span>
                                        LIVE
                                    </div>
                                ) : isSoon ? (
                                    <div className="bg-orange-500 text-white text-[10px] uppercase tracking-widest font-black px-3 py-1.5 rounded-sm shadow-md">
                                        STARTING SOON
                                    </div>
                                ) : (
                                    <div className="bg-zinc-800 text-zinc-300 border border-white/10 text-[10px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-sm shadow-md">
                                        UPCOMING
                                    </div>
                                )}

                                {stream.always_live === 1 && (
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-sm text-[10px] font-black tracking-widest uppercase bg-zinc-900 text-red-500 border border-red-500/30">
                                        FULL WEEKEND STREAM
                                    </span>
                                )}
                                <span className="inline-flex items-center px-3 py-1.5 rounded-sm text-[10px] font-black tracking-widest uppercase bg-zinc-800 text-white">
                                    {stream.category_name}
                                </span>
                                {stream.tag && (
                                    <span className="inline-flex items-center px-3 py-1.5 rounded-sm text-[10px] font-bold tracking-widest uppercase bg-zinc-800/80 text-zinc-400 border border-white/5">
                                        {stream.tag}
                                    </span>
                                )}
                            </div>

                            <h1 className="text-3xl lg:text-5xl font-black text-white tracking-tighter leading-[1.1]">
                                {stream.name}
                            </h1>
                        </div>

                        <div className="flex gap-4 shrink-0">
                            <ShareButton />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 mt-8 border-t border-white/5 relative z-10">
                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-zinc-500 tracking-widest uppercase mb-2">Session Start</span>
                            <span className="text-zinc-200 font-medium text-sm">
                                {new Date(stream.starts_at * 1000).toLocaleString(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })}
                            </span>
                            <span className="text-zinc-500 text-xs mt-1">
                                {new Date(stream.starts_at * 1000).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-zinc-500 tracking-widest uppercase mb-2">Session End</span>
                            <span className="text-zinc-200 font-medium text-sm">
                                {new Date(stream.ends_at * 1000).toLocaleString(undefined, { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' })}
                            </span>
                            <span className="text-zinc-500 text-xs mt-1">
                                {new Date(stream.ends_at * 1000).toLocaleDateString()}
                            </span>
                        </div>

                        <div className="flex flex-col">
                            <span className="text-[10px] font-black text-zinc-500 tracking-widest uppercase mb-2">Stream Source</span>
                            <span className="text-zinc-200 font-medium text-sm flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                Official Broadcast
                            </span>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

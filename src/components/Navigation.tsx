import Link from 'next/link';
import Image from 'next/image';

export default function Navigation() {
    return (
        <nav className="sticky top-0 z-50 w-full glass border-b border-white/5">
            <div className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-[72px] items-center justify-between">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-red-800 shadow-[0_0_20px_rgba(225,6,0,0.4)] group-hover:shadow-[0_0_30px_rgba(225,6,0,0.6)] transition-all duration-500 group-hover:scale-105 overflow-hidden">
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>
                                <svg
                                    className="relative w-5 h-5 text-white z-10"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2.5}
                                        d="M13 10V3L4 14h7v7l9-11h-7z"
                                    />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[22px] font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400 tracking-tighter leading-none">
                                    FORMULA<span className="text-red-600 ml-1">STREAM</span>
                                </span>
                                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-500 mt-0.5">Live Racing</span>
                            </div>
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-1 p-1 bg-zinc-900/50 rounded-full border border-white/5">
                            <Link
                                href="/"
                                className="text-white hover:bg-zinc-800/50 px-4 py-2 rounded-full text-sm font-semibold transition-all"
                            >
                                Live Streams
                            </Link>
                            <Link
                                href="/calendar"
                                className="text-white hover:bg-zinc-800/50 px-4 py-2 rounded-full text-sm font-semibold transition-all"
                            >
                                Race Calendar
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}

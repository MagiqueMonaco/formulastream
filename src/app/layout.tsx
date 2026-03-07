import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import Navigation from "@/components/Navigation";
import { TimeProvider } from "@/context/TimeContext";

export const metadata: Metadata = {
  title: "Formula Stream | External Sources & PPV",
  description: "Find external sources and Pay-Per-View broadcasts for your favorite motorsport events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <TimeProvider>
          <Navigation />
          <main className="flex-1 w-full max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
          <footer className="w-full border-t border-white/5 py-8 mt-auto relative">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <p className="text-center text-zinc-500 text-sm font-medium tracking-wide">
              Made with ❤️ using PPV
            </p>
          </footer>
        </TimeProvider>
      </body>
    </html>
  );
}

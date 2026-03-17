import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import packageJson from "../../package.json";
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <TimeProvider>
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1 py-8 sm:py-10">{children}</main>
            <footer className="border-t border-[var(--border)] py-8">
              <div className="page-shell grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_minmax(0,0.8fr)]">
                <div className="space-y-3">
                  <h2 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                    Formula Stream
                  </h2>
                  <p className="text-sm text-[var(--muted-foreground)]">
                    Version {packageJson.version}
                  </p>
                  <p className="max-w-md text-sm leading-6 text-[var(--muted-foreground)]">
                    Watch current Formula 1 listings, check the next race weekend,
                    and move between streams and schedule pages without losing context.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                    Navigation
                  </h2>
                  <nav className="flex flex-col gap-2 text-sm text-[var(--muted-foreground)]">
                    <Link href="/" className="hover:text-[var(--foreground)]">
                      Streams
                    </Link>
                    <Link href="/calendar" className="hover:text-[var(--foreground)]">
                      Calendar
                    </Link>
                  </nav>
                </div>

                <div className="space-y-3">
                  <h2 className="text-base font-semibold tracking-tight text-[var(--foreground)]">
                    Data
                  </h2>
                  <div className="space-y-2 text-sm leading-6 text-[var(--muted-foreground)]">
                    <p>Schedule data from Jolpica.</p>
                    <p>Stream listings from PPV.</p>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </TimeProvider>
      </body>
    </html>
  );
}

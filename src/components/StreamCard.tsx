import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { PpvStream } from "@/types/ppv";
import {
  getCoverageLabel,
  getStreamPresentation,
  getStreamStatus,
} from "@/utils/streamPresentation";

interface StreamCardProps {
  stream: PpvStream;
  timezone?: "local" | "track";
  trackTimezone?: string;
}

export default function StreamCard({
  stream,
  timezone = "track",
  trackTimezone = "UTC",
}: StreamCardProps) {
  const now = Date.now() / 1000;
  const streamUrl = `/${encodeURIComponent(stream.category_name)}/${stream.uri_name}`;
  const session = getStreamPresentation(stream);
  const status = getStreamStatus(stream, now);

  const startDate = new Date(stream.starts_at * 1000);
  const timeString = startDate.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: timezone === "track" ? trackTimezone : undefined,
  });

  return (
    <Link href={streamUrl} className="group block h-full">
      <article className="surface interactive-card flex h-full flex-col overflow-hidden">
        <div className="aspect-[16/9] border-b border-[var(--border)] bg-[var(--surface-muted)] p-4 transition-colors duration-150 group-hover:bg-[#171717]">
          <div className="flex h-full flex-col">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs text-[var(--muted-foreground)]">
                  {stream.category_name}
                </p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {getCoverageLabel(stream)}
                </p>
              </div>
              <span
                className="h-2 w-12 rounded-[4px] opacity-80 transition-opacity duration-150 group-hover:opacity-100"
                style={{ backgroundColor: session.accent }}
              />
            </div>

            <div className="mt-auto">
              <p className="text-sm text-[var(--muted-foreground)]">{session.label}</p>
              <p
                className="mt-1 text-[2rem] font-semibold leading-none tracking-tight transition-colors duration-150"
                style={{ color: session.accent }}
              >
                {session.code}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-3">
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Starts</p>
                <p className="mt-1 text-sm text-[var(--foreground)]">{timeString}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">Clock</p>
                <p className="mt-1 text-sm text-[var(--foreground)]">
                  {timezone === "track" ? "Track time" : "Local time"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge label={status.label} tone={status.tone} />
            {stream.always_live === 1 ? (
              <StatusBadge label="Weekend feed" tone="muted" />
            ) : null}
          </div>

          <div className="space-y-1">
            <h3 className="text-base font-semibold leading-6 tracking-tight text-[var(--foreground)] transition-colors duration-150 group-hover:text-white">
              {stream.name}
            </h3>
            {stream.tag ? (
              <p className="text-sm text-[var(--muted-foreground)]">{stream.tag}</p>
            ) : (
              <p className="text-sm text-[var(--muted-foreground)]">
                {stream.category_name}
              </p>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted-foreground)] transition-colors duration-150 group-hover:text-[var(--foreground)]">
            <span>{timeString}</span>
            <span>{status.label}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

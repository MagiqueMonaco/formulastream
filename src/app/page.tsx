import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import SessionCountdown from "@/components/SessionCountdown";
import StatusBadge from "@/components/StatusBadge";
import StreamsList from "@/components/StreamsList";
import { getNextRace } from "@/services/f1";
import { getStreams } from "@/services/ppv";
import type { PpvStream } from "@/types/ppv";

function isStreamLive(stream: PpvStream, now: number) {
  return (
    stream.always_live === 1 ||
    (now >= stream.starts_at && now <= stream.ends_at)
  );
}

function isStreamSoon(stream: PpvStream, now: number) {
  return !isStreamLive(stream, now) && stream.starts_at > now && stream.starts_at - now < 3600;
}

function getStreamHref(stream: PpvStream) {
  return `/${encodeURIComponent(stream.category_name)}/${stream.uri_name}`;
}

function formatStreamDateTime(timestamp: number) {
  return new Date(timestamp * 1000).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[140px_minmax(0,1fr)]">
      <dt className="text-sm text-[var(--muted-foreground)]">{label}</dt>
      <dd className="text-sm text-[var(--foreground)]">{value}</dd>
    </div>
  );
}

function StreamSummaryRow({
  label,
  stream,
  now,
}: {
  label: string;
  stream?: PpvStream;
  now: number;
}) {
  if (!stream) {
    return (
      <div className="border-t border-[var(--border)] px-5 py-4 first:border-t-0">
        <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
        <p className="mt-1 text-sm text-[var(--foreground)]">Not available</p>
      </div>
    );
  }

  const live = isStreamLive(stream, now);
  const soon = isStreamSoon(stream, now);

  return (
    <Link
      href={getStreamHref(stream)}
      className="interactive-row group block border-t border-[var(--border)] px-5 py-4 first:border-t-0"
    >
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
          <StatusBadge
            label={live ? "Live" : soon ? "Starting soon" : "Upcoming"}
            tone={live ? "live" : soon ? "warning" : "muted"}
          />
        </div>
        <p className="text-sm font-medium text-[var(--foreground)] transition-colors duration-150 group-hover:text-white">
          {stream.name}
        </p>
        <p className="text-sm text-[var(--muted-foreground)]">
          {live ? stream.category_name : formatStreamDateTime(stream.starts_at)}
        </p>
      </div>
    </Link>
  );
}

export default async function Home() {
  const [data, nextRace] = await Promise.all([getStreams(), getNextRace()]);

  if (!data || !data.success) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Stream data is unavailable"
          message="The PPV feed could not be loaded right now. Try again shortly."
        />
      </div>
    );
  }

  const formulaCategories = data.streams.filter(
    (category) =>
      category.category.toLowerCase().includes("motorsport") ||
      category.category.toLowerCase().includes("formula") ||
      category.category.toLowerCase().includes("f1") ||
      category.streams.some(
        (stream) =>
          stream.name.toLowerCase().includes("formula") ||
          stream.name.toLowerCase().includes("f1"),
      ),
  );

  const f1Streams = formulaCategories.flatMap((category) => {
    const name = category.category.toLowerCase();

    if (name.includes("motorsport") && !name.includes("formula") && !name.includes("f1")) {
      return category.streams.filter(
        (stream) =>
          stream.name.toLowerCase().includes("formula") ||
          stream.name.toLowerCase().includes("f1") ||
          stream.name.toLowerCase().includes("prix") ||
          stream.name.toLowerCase().includes("qualifying") ||
          stream.name.toLowerCase().includes("practice"),
      );
    }

    return category.streams;
  });

  const now = Date.now() / 1000;
  const currentAndUpcomingStreams = [...f1Streams]
    .filter((stream) => stream.always_live === 1 || stream.ends_at > now)
    .sort((left, right) => {
      const leftLive = isStreamLive(left, now);
      const rightLive = isStreamLive(right, now);
      const leftSoon = isStreamSoon(left, now);
      const rightSoon = isStreamSoon(right, now);

      if (leftLive !== rightLive) {
        return leftLive ? -1 : 1;
      }

      if (leftSoon !== rightSoon) {
        return leftSoon ? -1 : 1;
      }

      return left.starts_at - right.starts_at;
    });

  const activeStream = currentAndUpcomingStreams.find((stream) => isStreamLive(stream, now));
  const nextListedStream = currentAndUpcomingStreams.find(
    (stream) => stream.starts_at > now && stream.always_live !== 1,
  );

  const liveCount = currentAndUpcomingStreams.filter((stream) =>
    isStreamLive(stream, now),
  ).length;
  const next24HourCount = currentAndUpcomingStreams.filter(
    (stream) => stream.starts_at > now && stream.starts_at <= now + 86400,
  ).length;
  const weekendFeedCount = f1Streams.filter((stream) => stream.always_live === 1).length;
  const listedStreamCount = f1Streams.length;

  const watchHref = activeStream ? getStreamHref(activeStream) : "#live-events";

  return (
    <div className="page-shell space-y-8 pb-20">
      <section className="surface home-hero panel-hover motion-fade overflow-hidden">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.2fr)_22rem] lg:p-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                Formula 1 streams and race timing in one place.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--muted-foreground)]">
                Open the current live listing, check the next round schedule, or
                browse every available Formula 1 stream on this page.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href={watchHref} className="button-primary">
                {activeStream ? "Open live stream" : "Browse streams"}
              </Link>
              <Link href="/calendar" className="button-secondary">
                View calendar
              </Link>
            </div>

            <dl className="grid gap-4 border-t border-[var(--border)] pt-6 sm:grid-cols-2 xl:grid-cols-4">
              <div className="space-y-1">
                <dt className="text-sm text-[var(--muted-foreground)]">Live now</dt>
                <dd className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {liveCount}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-sm text-[var(--muted-foreground)]">Next 24 hours</dt>
                <dd className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {next24HourCount}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-sm text-[var(--muted-foreground)]">
                  Weekend feeds
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {weekendFeedCount}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-sm text-[var(--muted-foreground)]">
                  Listed streams
                </dt>
                <dd className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                  {listedStreamCount}
                </dd>
              </div>
            </dl>
          </div>

          <div className="surface-muted panel-hover motion-fade motion-delay-1 overflow-hidden">
            <div className="px-5 py-5">
              <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                Stream access
              </h2>
            </div>
            <StreamSummaryRow label="Live now" stream={activeStream} now={now} />
            <StreamSummaryRow
              label="Next listing"
              stream={nextListedStream}
              now={now}
            />
            <StreamSummaryRow
              label="Weekend feed"
              stream={currentAndUpcomingStreams.find((stream) => stream.always_live === 1)}
              now={now}
            />
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_22rem]">
        <div className="surface panel-hover motion-fade motion-delay-1 p-5 sm:p-6">
          {nextRace ? (
            <SessionCountdown race={nextRace} />
          ) : (
            <EmptyState
              title="Next round unavailable"
              message="The race schedule could not be loaded right now, but the stream listings below are still available."
            />
          )}
        </div>

        <aside className="surface panel-hover motion-fade motion-delay-2 p-5">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
            Coverage summary
          </h2>

          <dl className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            <DetailRow
              label="Next round"
              value={nextRace?.raceName ?? "Unavailable"}
            />
            <DetailRow
              label="Circuit"
              value={
                nextRace
                  ? `${nextRace.Circuit.circuitName}, ${nextRace.Circuit.Location.country}`
                  : "Unavailable"
              }
            />
            <DetailRow
              label="Source categories"
              value={formulaCategories.length.toString()}
            />
            <DetailRow
              label="Listed streams"
              value={f1Streams.length.toString()}
            />
          </dl>
        </aside>
      </section>

      <section id="live-events" className="space-y-4 scroll-mt-24">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
              Available streams
            </h2>
            <p className="text-sm leading-6 text-[var(--muted-foreground)]">
              Live sessions and upcoming events from the current Formula 1
              stream categories.
            </p>
          </div>
          <p className="text-sm text-[var(--muted-foreground)]">
            {f1Streams.length} streams
          </p>
        </div>

        {f1Streams.length > 0 ? (
          <StreamsList f1Streams={f1Streams} />
        ) : (
          <EmptyState
            title="No streams are listed"
            message="There are currently no Formula 1 stream entries in the PPV feed. Check back closer to the next race weekend or open the calendar for the season schedule."
            actionHref="/calendar"
            actionLabel="Open calendar"
          />
        )}
      </section>
    </div>
  );
}

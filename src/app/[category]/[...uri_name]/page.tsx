import Link from "next/link";
import { notFound } from "next/navigation";
import EmptyState from "@/components/EmptyState";
import ShareButton from "@/components/ShareButton";
import StatusBadge from "@/components/StatusBadge";
import { getStreams } from "@/services/ppv";
import {
  getCoverageLabel,
  getStreamPresentation,
  getStreamStatus,
} from "@/utils/streamPresentation";

interface StreamPageProps {
  params: Promise<{
    category: string;
    uri_name: string[];
  }>;
}

function formatDateTime(timestamp: number) {
  return new Date(timestamp * 1000).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatTimeOnly(timestamp: number) {
  return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[120px_minmax(0,1fr)]">
      <dt className="text-sm text-[var(--muted-foreground)]">{label}</dt>
      <dd className="text-sm text-[var(--foreground)]">{value}</dd>
    </div>
  );
}

function PlayerFallback({
  title,
  label,
  code,
  accent,
  startsAt,
  categoryName,
}: {
  title: string;
  label: string;
  code: string;
  accent: string;
  startsAt: number;
  categoryName: string;
}) {
  return (
    <div className="flex h-full items-center justify-center bg-[var(--surface-muted)] p-6">
      <div className="w-full max-w-lg space-y-6">
        <div className="space-y-2">
          <p className="text-sm text-[var(--muted-foreground)]">{categoryName}</p>
          <p className="text-sm text-[var(--muted-foreground)]">{label}</p>
          <p
            className="text-[3rem] font-semibold leading-none tracking-tight"
            style={{ color: accent }}
          >
            {code}
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
            {title}
          </h2>
          <p className="text-sm leading-6 text-[var(--muted-foreground)]">
            No embedded player is available for this listing yet. Check the start
            time below and return when the stream is ready.
          </p>
        </div>

        <div className="border-t border-[var(--border)] pt-4">
          <p className="text-sm text-[var(--muted-foreground)]">Starts</p>
          <p className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(startsAt)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default async function StreamPage({ params }: StreamPageProps) {
  const resolvedParams = await params;
  const decodedCategory = decodeURIComponent(resolvedParams.category);
  const uriName = resolvedParams.uri_name.join("/");

  const data = await getStreams();

  if (!data || !data.success) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Stream data is unavailable"
          message="The PPV feed could not be loaded right now. Try again shortly."
          actionHref="/"
          actionLabel="Back to streams"
        />
      </div>
    );
  }

  const categoryData = data.streams.find(
    (category) => category.category.toLowerCase() === decodedCategory.toLowerCase(),
  );

  if (!categoryData) {
    notFound();
  }

  const stream = categoryData.streams.find((entry) => entry.uri_name === uriName);

  if (!stream) {
    notFound();
  }

  const now = Date.now() / 1000;
  const status = getStreamStatus(stream, now);
  const presentation = getStreamPresentation(stream);

  return (
    <div className="page-shell space-y-6 pb-16">
      <nav
        className="flex flex-wrap items-center gap-2 text-sm text-[var(--muted-foreground)]"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-[var(--foreground)]">
          Streams
        </Link>
        <span>/</span>
        <span>{stream.category_name}</span>
        <span>/</span>
        <span className="text-[var(--foreground)]">{stream.name}</span>
      </nav>

      <section className="surface overflow-hidden">
        <div className="border-b border-[var(--border)] p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge label={status.label} tone={status.tone} />
                <StatusBadge label={presentation.label} tone="muted" />
                <StatusBadge label={getCoverageLabel(stream)} tone="muted" />
                {stream.tag ? <StatusBadge label={stream.tag} tone="muted" /> : null}
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
                  {stream.name}
                </h1>
                <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                  {stream.category_name}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/" className="button-secondary">
                Back to streams
              </Link>
              <Link href="/calendar" className="button-secondary">
                Open calendar
              </Link>
              <ShareButton />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.6fr)_22rem]">
          <div className="border-b border-[var(--border)] lg:border-b-0 lg:border-r">
            <div className="aspect-[16/9] bg-black">
              {stream.iframe ? (
                stream.iframe.trim().startsWith("<iframe") ? (
                  <div
                    className="h-full w-full"
                    dangerouslySetInnerHTML={{
                      __html: stream.iframe.includes("allow=")
                        ? stream.iframe.replace(
                            /allow=(["'])(.*?)\1/,
                            "allow=$1autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback; $2$1",
                          )
                        : stream.iframe.replace(
                            "<iframe",
                            '<iframe allow="autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback"',
                          ),
                    }}
                  />
                ) : (
                  <iframe
                    src={stream.iframe}
                    className="h-full w-full border-0"
                    allowFullScreen
                    scrolling="no"
                    allow="autoplay; fullscreen; picture-in-picture; encrypted-media; remote-playback"
                  />
                )
              ) : (
                <PlayerFallback
                  title={stream.name}
                  label={presentation.label}
                  code={presentation.code}
                  accent={presentation.accent}
                  startsAt={stream.starts_at}
                  categoryName={stream.category_name}
                />
              )}
            </div>

            <div className="grid gap-4 border-t border-[var(--border)] p-5 sm:grid-cols-3 sm:p-6">
              <div className="space-y-1">
                <p className="text-sm text-[var(--muted-foreground)]">Starts</p>
                <p className="text-sm text-[var(--foreground)]">
                  {formatDateTime(stream.starts_at)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-[var(--muted-foreground)]">Ends</p>
                <p className="text-sm text-[var(--foreground)]">
                  {formatDateTime(stream.ends_at)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-[var(--muted-foreground)]">Window</p>
                <p className="text-sm text-[var(--foreground)]">
                  {formatTimeOnly(stream.starts_at)} to {formatTimeOnly(stream.ends_at)}
                </p>
              </div>
            </div>
          </div>

          <aside className="bg-[var(--surface-muted)] p-5 sm:p-6">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm text-[var(--muted-foreground)]">
                  Session type
                </p>
                <p
                  className="text-[2.75rem] font-semibold leading-none tracking-tight"
                  style={{ color: presentation.accent }}
                >
                  {presentation.code}
                </p>
                <p className="text-sm text-[var(--foreground)]">
                  {presentation.label}
                </p>
              </div>

              <dl className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
                <DetailRow label="Status" value={status.label} />
                <DetailRow label="Source" value={stream.iframe ? "Embedded player" : "Listing only"} />
                <DetailRow label="Category" value={stream.category_name} />
                <DetailRow label="Access" value={getCoverageLabel(stream)} />
              </dl>

              <div className="space-y-2">
                <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                  Watching
                </h2>
                <p className="text-sm leading-6 text-[var(--muted-foreground)]">
                  Use the embedded player if it is available. If not, keep this
                  page bookmarked and return when the stream window opens.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

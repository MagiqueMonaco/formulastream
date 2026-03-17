import Link from "next/link";

interface EmptyStateProps {
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
}

export default function EmptyState({
  title,
  message,
  actionHref,
  actionLabel,
}: EmptyStateProps) {
  return (
    <div className="surface p-6 sm:p-8">
      <div className="max-w-xl space-y-3">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h2>
        <p className="text-sm leading-6 text-[var(--muted-foreground)]">
          {message}
        </p>
        {actionHref && actionLabel ? (
          <div className="pt-2">
            <Link href={actionHref} className="button-secondary">
              {actionLabel}
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

interface StatusBadgeProps {
  label: string;
  tone?: "default" | "live" | "muted" | "success" | "warning";
}

export default function StatusBadge({
  label,
  tone = "default",
}: StatusBadgeProps) {
  return (
    <span className="status-badge" data-tone={tone}>
      {label}
    </span>
  );
}

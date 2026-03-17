import { PpvStream } from "@/types/ppv";

export interface StreamPresentation {
  code: string;
  label: string;
  accent: string;
}

export function getStreamPresentation(stream: PpvStream): StreamPresentation {
  const source = `${stream.name} ${stream.tag ?? ""}`.toLowerCase();

  if (source.includes("sprint shootout") || source.includes("shootout")) {
    return { code: "SQ", label: "Sprint Shootout", accent: "#b88739" };
  }

  if (source.includes("qualifying") || source.includes("quali")) {
    return { code: "Q", label: "Qualifying", accent: "#b88739" };
  }

  if (source.includes("sprint")) {
    return { code: "SPR", label: "Sprint", accent: "#b6d09f" };
  }

  if (source.includes("practice 1") || source.includes("fp1")) {
    return { code: "FP1", label: "Practice 1", accent: "#d4d4d8" };
  }

  if (source.includes("practice 2") || source.includes("fp2")) {
    return { code: "FP2", label: "Practice 2", accent: "#d4d4d8" };
  }

  if (source.includes("practice 3") || source.includes("fp3")) {
    return { code: "FP3", label: "Practice 3", accent: "#d4d4d8" };
  }

  if (source.includes("grand prix") || source.includes("race")) {
    return { code: "RACE", label: "Grand Prix", accent: "#e10600" };
  }

  return { code: "F1", label: "Live session", accent: "#8d8d93" };
}

export function getCoverageLabel(stream: PpvStream) {
  return stream.always_live === 1 ? "Weekend feed" : "Scheduled feed";
}

export function getStreamStatus(stream: PpvStream, now: number) {
  const isLive =
    stream.always_live === 1 ||
    (now >= stream.starts_at && now <= stream.ends_at);
  const isSoon = !isLive && stream.starts_at > now && stream.starts_at - now < 3600;

  return {
    isLive,
    isSoon,
    label: isLive ? "Live" : isSoon ? "Starting soon" : "Upcoming",
    tone: (isLive ? "live" : isSoon ? "warning" : "muted") as
      | "live"
      | "warning"
      | "muted",
  };
}

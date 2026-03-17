import { getCurrentSeason } from "@/services/f1";
import EmptyState from "@/components/EmptyState";
import CalendarClientView from "./CalendarClientView";

export default async function SeasonPage() {
  const races = await getCurrentSeason();

  if (!races || races.length === 0) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Race calendar is unavailable"
          message="The current season schedule could not be loaded right now. Try again shortly."
        />
      </div>
    );
  }

  return <CalendarClientView races={races} />;
}

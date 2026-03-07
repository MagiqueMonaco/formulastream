export interface F1Session {
  date: string;
  time: string;
}

export interface F1Race {
  season: string;
  round: string;
  url: string;
  raceName: string;
  Circuit: {
    circuitId: string;
    url: string;
    circuitName: string;
    Location: {
      lat: string;
      long: string;
      locality: string;
      country: string;
    };
  };
  date: string;
  time: string;
  FirstPractice?: F1Session;
  SecondPractice?: F1Session;
  ThirdPractice?: F1Session;
  Qualifying?: F1Session;
  Sprint?: F1Session;
  SprintShootout?: F1Session;
}

export interface ErgastResponse {
  MRData: {
    RaceTable: {
      season: string;
      round: string;
      Races: F1Race[];
    };
  };
}

export async function getNextRace(): Promise<F1Race | null> {
  try {
    const response = await fetch("https://api.jolpi.ca/ergast/f1/current/next.json", {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      console.error("Failed to fetch F1 next race schedule:", response.status, response.statusText);
      return null;
    }

    const data: ErgastResponse = await response.json();
    return data.MRData.RaceTable.Races[0] || null;
  } catch (error) {
    console.error("Error fetching F1 next race schedule:", error);
    return null;
  }
}

export async function getCurrentSeason(): Promise<F1Race[]> {
  try {
    const response = await fetch("https://api.jolpi.ca/ergast/f1/current.json", {
      next: { revalidate: 3600 * 24 }, // Cache for 24 hours
    });

    if (!response.ok) {
      console.error("Failed to fetch F1 season schedule:", response.status, response.statusText);
      return [];
    }

    const data: ErgastResponse = await response.json();
    return data.MRData.RaceTable.Races || [];
  } catch (error) {
    console.error("Error fetching F1 season schedule:", error);
    return [];
  }
}

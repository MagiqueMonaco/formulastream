import { PpvStreamsResponse, PpvPingResponse } from '../types/ppv';

const API_BASE_URL = process.env.PPV_BASE_URL || 'https://api.ppv.to/api';

/**
 * Fetch available streams and categories from the PPV API.
 * Uses Next.js data fetching with a 60-second revalidation period.
 */
export async function getStreams(): Promise<PpvStreamsResponse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/streams`, {
      next: { revalidate: 60 }, // Poll every 1 minute
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch streams: ${response.status} ${response.statusText}`);
    }

    const data: PpvStreamsResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching PPV streams:', error);
    return null;
  }
}

/**
 * Fetch backup domains using the ping endpoint.
 */
export async function pingApi(): Promise<PpvPingResponse | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/ping`, {
      next: { revalidate: 3600 }, // Less frequent revalidation for domains
    });

    if (!response.ok) {
      throw new Error(`Failed to ping API: ${response.status}`);
    }

    const data: PpvPingResponse = await response.json();
    return data;
  } catch (error) {
    console.error('Error pinging PPV API:', error);
    return null;
  }
}

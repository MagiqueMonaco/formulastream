export interface PpvPingResponse {
  success: boolean;
  domains: string[];
}

export interface PpvStream {
  id: number;
  name: string;
  tag?: string;
  poster: string;
  uri_name: string;
  starts_at: number;
  ends_at: number;
  always_live: 0 | 1;
  category_name: string;
  iframe?: string;
  allowpaststreams: 0 | 1;
}

export interface PpvStreamCategory {
  category: string;
  id: number;
  always_live: 0 | 1;
  streams: PpvStream[];
}

export interface PpvStreamsResponse {
  success: boolean;
  timestamp: number;
  READ_ME: string;
  performance: number;
  streams: PpvStreamCategory[];
}

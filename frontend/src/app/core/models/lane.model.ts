export interface Lane {
  id: number;
  name: string;
  originCity: string | null;
  destinationCity: string | null;
}

export interface LaneRequest {
  name: string;
  originCity: string | null;
  destinationCity: string | null;
}

export interface ApiError {
  status: number;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

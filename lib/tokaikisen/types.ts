export type SeatStatus = "available" | "limited" | "full" | "unknown";

export type WatchCondition = {
  id: string;
  name: string;
  fromPort: string;
  toPort: string;
  startDate: string;
  endDate: string;
  shipType?: "large" | "jet" | "any";
  enabled: boolean;
};

export type SailingAvailability = {
  conditionId: string;
  date: string;
  ship: string;
  shipType: "large" | "jet" | "unknown";
  departure: string;
  arrival: string;
  seatClass: string;
  rawStatus: string;
  status: SeatStatus;
};

export type ConditionAvailability = {
  condition: WatchCondition;
  fetchedAt: string;
  items: SailingAvailability[];
  error?: string;
};

export type OfficialSeatResponse = {
  status?: string;
  result?: {
    query?: {
      from?: string;
      to?: string;
      date?: string;
    };
    seats_availability?: Array<{
      date: string;
      info?: Array<{
        type?: number;
        ship?: string;
        departure?: string;
        arrival?: string;
        seat?: Array<{
          class?: string;
          status?: string;
        }>;
      }>;
    }>;
  };
};

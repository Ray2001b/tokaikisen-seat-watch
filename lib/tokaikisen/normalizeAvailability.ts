import type {
  OfficialSeatResponse,
  SailingAvailability,
  SeatStatus,
  WatchCondition,
} from "./types";

export function normalizeSeatStatus(rawStatus: string | undefined): SeatStatus {
  if (rawStatus === "○" || rawStatus === "〇") return "available";
  if (rawStatus === "△" || rawStatus === "▲") return "limited";
  if (rawStatus === "×" || rawStatus === "x" || rawStatus === "X") return "full";
  return "unknown";
}

export function expandDateRange(startDate: string, endDate: string): string[] {
  const start = parseDateOnly(startDate);
  const end = parseDateOnly(endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    throw new Error("Invalid date range");
  }

  if (start > end) {
    throw new Error("startDate must be before or equal to endDate");
  }

  const dates: string[] = [];
  const cursor = new Date(start);

  while (cursor <= end) {
    dates.push(formatDateOnly(cursor));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return dates;
}

export function normalizeOfficialResponse(
  response: OfficialSeatResponse,
  condition: WatchCondition,
): SailingAvailability[] {
  const dates = response.result?.seats_availability ?? [];

  return dates.flatMap((dateItem) =>
    (dateItem.info ?? []).flatMap((info) => {
      const shipType = normalizeShipType(info.type);

      if (condition.shipType && condition.shipType !== "any" && condition.shipType !== shipType) {
        return [];
      }

      return (info.seat ?? []).map((seat) => ({
        conditionId: condition.id,
        date: dateItem.date,
        ship: info.ship ?? shipTypeLabel(shipType),
        shipType,
        departure: info.departure ?? "",
        arrival: info.arrival ?? "",
        seatClass: seat.class ?? "未設定",
        rawStatus: seat.status ?? "",
        status: normalizeSeatStatus(seat.status),
      }));
    }),
  );
}

function normalizeShipType(type: number | undefined): SailingAvailability["shipType"] {
  if (type === 1) return "large";
  if (type === 2) return "jet";
  return "unknown";
}

function shipTypeLabel(shipType: SailingAvailability["shipType"]): string {
  if (shipType === "large") return "客船";
  if (shipType === "jet") return "ジェット船";
  return "不明";
}

function parseDateOnly(date: string): Date {
  return new Date(`${date}T00:00:00.000Z`);
}

function formatDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

import {
  expandDateRange,
  normalizeOfficialResponse,
} from "./normalizeAvailability";
import type {
  ConditionAvailability,
  OfficialSeatResponse,
  WatchCondition,
} from "./types";

const API_BASE_URL =
  process.env.TOKAIKISEN_API_BASE_URL ?? "https://www.tokaikisen.co.jp/ReservStat/api";

export async function fetchAvailabilityForCondition(
  condition: WatchCondition,
): Promise<ConditionAvailability> {
  const fetchedAt = new Date().toISOString();

  if (!condition.enabled) {
    return { condition, fetchedAt, items: [] };
  }

  try {
    const dates = expandDateRange(condition.startDate, condition.endDate);
    const responses = await Promise.all(dates.map((date) => fetchOfficialSeats(condition, date)));
    const items = responses.flatMap((response) => normalizeOfficialResponse(response, condition));

    return { condition, fetchedAt, items };
  } catch (error) {
    return {
      condition,
      fetchedAt,
      items: [],
      error: error instanceof Error ? error.message : "Unknown fetch error",
    };
  }
}

export async function fetchAvailabilityForConditions(
  conditions: WatchCondition[],
): Promise<ConditionAvailability[]> {
  return Promise.all(conditions.map((condition) => fetchAvailabilityForCondition(condition)));
}

async function fetchOfficialSeats(
  condition: WatchCondition,
  date: string,
): Promise<OfficialSeatResponse> {
  const url = new URL(`${API_BASE_URL}/seats`);
  url.searchParams.set("from", condition.fromPort);
  url.searchParams.set("to", condition.toPort);
  url.searchParams.set("date", date);

  const response = await fetch(url, {
    cache: "no-store",
    headers: {
      Accept: "application/json, text/plain, */*",
      Referer: "https://www.tokaikisen.co.jp/boarding/vacantseat/result.php",
      "User-Agent": "tokaikisen-seat-watch/0.1 personal availability viewer",
    },
  });

  if (!response.ok) {
    throw new Error(`Tokai Kisen API returned ${response.status} for ${date}`);
  }

  return response.json() as Promise<OfficialSeatResponse>;
}

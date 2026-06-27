import { describe, expect, it } from "vitest";
import {
  expandDateRange,
  normalizeOfficialResponse,
  normalizeSeatStatus,
} from "@/lib/tokaikisen/normalizeAvailability";
import type { WatchCondition } from "@/lib/tokaikisen/types";

const condition: WatchCondition = {
  id: "test",
  name: "東京→大島",
  fromPort: "東京",
  toPort: "大島",
  startDate: "2026-08-07",
  endDate: "2026-08-10",
  shipType: "any",
  enabled: true,
};

describe("normalizeSeatStatus", () => {
  it("maps official symbols to internal statuses", () => {
    expect(normalizeSeatStatus("○")).toBe("available");
    expect(normalizeSeatStatus("△")).toBe("limited");
    expect(normalizeSeatStatus("×")).toBe("full");
    expect(normalizeSeatStatus("?")).toBe("unknown");
  });
});

describe("expandDateRange", () => {
  it("expands an inclusive date range", () => {
    expect(expandDateRange("2026-08-07", "2026-08-10")).toEqual([
      "2026-08-07",
      "2026-08-08",
      "2026-08-09",
      "2026-08-10",
    ]);
  });
});

describe("normalizeOfficialResponse", () => {
  it("flattens official availability by seat class", () => {
    const items = normalizeOfficialResponse(
      {
        result: {
          seats_availability: [
            {
              date: "2026-08-07",
              info: [
                {
                  type: 2,
                  ship: "セブンアイランド",
                  departure: "08:30",
                  arrival: "10:15",
                  seat: [{ class: "普通席", status: "△" }],
                },
              ],
            },
          ],
        },
      },
      condition,
    );

    expect(items).toEqual([
      {
        conditionId: "test",
        date: "2026-08-07",
        ship: "セブンアイランド",
        shipType: "jet",
        departure: "08:30",
        arrival: "10:15",
        seatClass: "普通席",
        rawStatus: "△",
        status: "limited",
      },
    ]);
  });
});

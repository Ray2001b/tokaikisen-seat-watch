import { watchConditionSchema } from "./schema";
import { getDatabase } from "@/lib/db/client";
import type { WatchCondition } from "@/lib/tokaikisen/types";

type ConditionRow = {
  id: string;
  name: string;
  from_port: string;
  to_port: string;
  start_date: string;
  end_date: string;
  ship_type: "large" | "jet" | "any";
  enabled: 0 | 1;
};

const DEFAULT_CONDITION: WatchCondition = {
  id: "tokyo-oshima-2026-08-07-10",
  name: "東京→大島 2026/8/7-10",
  fromPort: "東京",
  toPort: "大島",
  startDate: "2026-08-07",
  endDate: "2026-08-10",
  shipType: "any",
  enabled: true,
};

export function listConditions(): WatchCondition[] {
  seedDefaultConditionIfNeeded();

  const rows = getDatabase()
    .prepare(
      `SELECT id, name, from_port, to_port, start_date, end_date, ship_type, enabled
       FROM conditions
       ORDER BY created_at ASC`,
    )
    .all() as ConditionRow[];

  return rows.map((row) =>
    watchConditionSchema.parse({
      id: row.id,
      name: row.name,
      fromPort: row.from_port,
      toPort: row.to_port,
      startDate: row.start_date,
      endDate: row.end_date,
      shipType: row.ship_type,
      enabled: row.enabled === 1,
    }),
  );
}

export function recordFetchLog(conditionId: string, status: "success" | "error", message?: string) {
  getDatabase()
    .prepare(
      `INSERT INTO fetch_logs (condition_id, fetched_at, status, message)
       VALUES (?, ?, ?, ?)`,
    )
    .run(conditionId, new Date().toISOString(), status, message ?? null);
}

function seedDefaultConditionIfNeeded() {
  const count = getDatabase().prepare("SELECT COUNT(*) AS count FROM conditions").get() as {
    count: number;
  };

  if (count.count > 0) return;

  const now = new Date().toISOString();
  getDatabase()
    .prepare(
      `INSERT INTO conditions
       (id, name, from_port, to_port, start_date, end_date, ship_type, enabled, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      DEFAULT_CONDITION.id,
      DEFAULT_CONDITION.name,
      DEFAULT_CONDITION.fromPort,
      DEFAULT_CONDITION.toPort,
      DEFAULT_CONDITION.startDate,
      DEFAULT_CONDITION.endDate,
      DEFAULT_CONDITION.shipType,
      DEFAULT_CONDITION.enabled ? 1 : 0,
      now,
      now,
    );
}

import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const conditions = sqliteTable("conditions", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  fromPort: text("from_port").notNull(),
  toPort: text("to_port").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  shipType: text("ship_type").notNull().default("any"),
  enabled: integer("enabled", { mode: "boolean" }).notNull().default(true),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const fetchLogs = sqliteTable("fetch_logs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  conditionId: text("condition_id").notNull(),
  fetchedAt: text("fetched_at").notNull(),
  status: text("status").notNull(),
  message: text("message"),
});

export const notificationEvents = sqliteTable("notification_events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  conditionId: text("condition_id").notNull(),
  eventType: text("event_type").notNull(),
  payloadJson: text("payload_json").notNull(),
  createdAt: text("created_at").notNull(),
});

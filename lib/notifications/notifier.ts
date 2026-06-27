import type { SailingAvailability, WatchCondition } from "@/lib/tokaikisen/types";

export type NotificationEvent = {
  condition: WatchCondition;
  availableItems: SailingAvailability[];
};

export async function notifyAvailabilityChange(event: NotificationEvent) {
  void event;
  // Future extension point: mail, LINE, Discord, or browser push can be added here.
  return { sent: false, reason: "notifications are not enabled yet" };
}

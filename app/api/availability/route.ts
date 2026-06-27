import { listConditions, recordFetchLog } from "@/lib/conditions/repository";
import { fetchAvailabilityForConditions } from "@/lib/tokaikisen/fetchAvailability";

export async function GET() {
  const results = await fetchAvailabilityForConditions(listConditions());

  for (const result of results) {
    recordFetchLog(result.condition.id, result.error ? "error" : "success", result.error);
  }

  return Response.json({ results });
}

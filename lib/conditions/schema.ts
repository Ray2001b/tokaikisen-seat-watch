import { z } from "zod";

export const watchConditionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  fromPort: z.string().min(1),
  toPort: z.string().min(1),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  shipType: z.enum(["large", "jet", "any"]).default("any"),
  enabled: z.boolean().default(true),
});

export type WatchConditionInput = z.infer<typeof watchConditionSchema>;

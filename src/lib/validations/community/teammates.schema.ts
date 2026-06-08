import { z } from "zod";

export const teammatesSchema = z.object({
  sport: z.string().min(1, "Please select a sport"),

  location: z.string().min(3, "Location is required"),

  playersNeeded: z.coerce
    .number()
    .min(1, "Minimum 1 player")
    .max(50, "Too many players"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must not exceed 500 characters"),
});

export type TeammatesFormData = z.infer<typeof teammatesSchema>;

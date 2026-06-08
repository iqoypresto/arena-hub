import { z } from "zod";

export const venueReviewSchema = z.object({
  venueId: z
    .string()
    .min(1, "Please select a venue"),

  rating: z.coerce
    .number()
    .min(1, "Rating is required")
    .max(5, "Maximum rating is 5"),

  review: z
    .string()
    .min(
      10,
      "Review must be at least 10 characters"
    )
    .max(
      500,
      "Review must not exceed 500 characters"
    ),

  image: z.any().optional(),
});

export type VenueReviewFormData =
  z.infer<typeof venueReviewSchema>;
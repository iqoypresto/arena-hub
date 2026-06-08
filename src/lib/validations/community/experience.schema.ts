import { z } from "zod";

export const experienceSchema = z.object({
  category: z
    .string()
    .min(1, "Please select a category"),

  caption: z
    .string()
    .min(10, "Caption must be at least 10 characters")
    .max(500, "Caption must not exceed 500 characters"),

  image: z.any().optional(),
});

export type ExperienceFormData =
  z.infer<typeof experienceSchema>;
export type PostType =
  | "experience"
  | "teammates"
  | "review";

export type CreatePostFormData = {
  category?: string;
  caption?: string;

  sport?: string;
  location?: string;
  playersNeeded?: number;
  description?: string;

  venueId?: string;
  rating?: number;
  review?: string;
};
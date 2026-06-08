export type PostType =
  | "experience"
  | "teammates"
  | "review";

export interface Post {
  id: number;

  type: PostType;

  author: {
    name: string;
    avatar: string;
  };

  category: string;

  caption: string;

  image?: string;

  likes: number;

  comments: number;

  createdAt: string;

  location?: string;

  playersNeeded?: number;

  venueName?: string;

  rating?: number;
}
export interface Post {
  id: number;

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
}
import type { Post } from "../types";

export const mockPosts: Post[] = [
  {
    id: 1,
    type: 'experience',
    author: {
      name: "Michael Jordan",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    category: "Basketball",
    caption:
      "Great scrimmage session today at GO Basket Senayan. Looking for players next weekend.",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc",
    likes: 125,
    comments: 24,
    createdAt: "2h ago",
  },

  {
    id: 2,
    type: 'experience',
    author: {
      name: "Sarah Wilson",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    category: "Padel",
    caption:
      "First time trying padel and I'm addicted already!",
    image:
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6",
    likes: 84,
    comments: 12,
    createdAt: "5h ago",
  },

  {
    id: 3,
    type: 'experience',
    author: {
      name: "Kevin Hart",
      avatar: "https://i.pravatar.cc/150?img=8",
    },
    category: "Futsal",
    caption:
      "Need two more players for Saturday night futsal match.",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    likes: 53,
    comments: 8,
    createdAt: "1 day ago",
  },
];
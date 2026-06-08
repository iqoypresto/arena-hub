import {
  type Category,
  type TopPlayer,
  type TrendingTopic,
} from "../../../types/Community";
import type { Post } from "../types";

export const categories: Category[] = [
  {
    id: 1,
    name: "All",
    icon: "🔥",
  },
  {
    id: 2,
    name: "Basketball",
    icon: "🏀",
  },
  {
    id: 3,
    name: "Futsal",
    icon: "⚽",
  },
  {
    id: 4,
    name: "Padel",
    icon: "🎾",
  },
  {
    id: 5,
    name: "Badminton",
    icon: "🏸",
  },
  {
    id: 6,
    name: "Running",
    icon: "🏃",
  },
];

export const trendingTopics: TrendingTopic[] = [
  {
    id: 1,
    tag: "#Basketball",
  },
  {
    id: 2,
    tag: "#Padel",
  },
  {
    id: 3,
    tag: "#WeekendMatch",
  },
  {
    id: 4,
    tag: "#ArenaHub",
  },
];

export const topPlayers: TopPlayer[] = [
  {
    id: 1,
    name: "Ahmad Rizky",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    points: 520,
  },
  {
    id: 2,
    name: "Dimas",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    points: 470,
  },
  {
    id: 3,
    name: "Fajar",
    avatar: "https://randomuser.me/api/portraits/men/24.jpg",
    points: 430,
  },
];


export const posts: Post[] = [
  {
    id: 1,

    author: {
      name: "Michael Jordan",
      avatar:
        "https://i.pravatar.cc/150?img=1",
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

    author: {
      name: "Sarah Wilson",
      avatar:
        "https://i.pravatar.cc/150?img=5",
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

    author: {
      name: "Kevin Hart",
      avatar:
        "https://i.pravatar.cc/150?img=8",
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
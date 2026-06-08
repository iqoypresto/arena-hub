import {
  type Category,
  type TopPlayer,
  type TrendingTopic,
} from "../../../types/Community";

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



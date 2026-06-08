import type { Venue } from "./types";

export const venues: Venue[] = [
  {
    id: 1,
    name: "Padel House Jakarta",
    category: "Padel",
    location: "Jakarta Selatan",
    description:
      "Premium indoor padel venue with international standard courts, professional lighting, and modern facilities for both casual and competitive players.",

    images: [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b",
      "https://images.unsplash.com/photo-1547347298-4074fc3086f0",
    ],

    rating: 4.8,
    price: 300000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },

  {
    id: 2,
    name: "GO Basket Senayan",
    category: "Basketball",
    location: "Jakarta Pusat",
    description:
      "Modern basketball arena featuring FIBA standard courts, spectator seating, locker rooms, and a dedicated training area.",

    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc",
      "https://images.unsplash.com/photo-1519861531473-9200262188bf",
      "https://images.unsplash.com/photo-1505666287802-931dc83948e9",
    ],

    rating: 4.7,
    price: 250000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },

  {
    id: 3,
    name: "Futsal Station Bandung",
    category: "Futsal",
    location: "Bandung",
    description:
      "Large futsal complex with synthetic grass fields, tournament facilities, changing rooms, and food court access.",

    images: [
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
      "https://images.unsplash.com/photo-1552667466-07770ae110d0",
      "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
    ],

    rating: 4.9,
    price: 200000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },

  {
    id: 4,
    name: "Badminton Arena Surabaya",
    category: "Badminton",
    location: "Surabaya",
    description:
      "Professional badminton center with multiple courts, high ceilings, air circulation system, and training packages.",

    images: [
      "https://images.unsplash.com/photo-1613918431703-aa5083a5f11f",
      "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea",
      "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff",
    ],

    rating: 4.6,
    price: 180000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },

  {
    id: 5,
    name: "Arena Tennis BSD",
    category: "Tennis",
    location: "BSD City",
    description:
      "Outdoor and indoor tennis courts with coaching programs, equipment rental, and tournament-ready facilities.",

    images: [
      "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6",
      "https://images.unsplash.com/photo-1542144582-1ba00456b5e3",
      "https://images.unsplash.com/photo-1531315630201-bb15abeb1653",
    ],

    rating: 4.8,
    price: 350000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },

  {
    id: 6,
    name: "Champion Sports Center",
    category: "Multi Sport",
    location: "Bekasi",
    description:
      "One-stop sports complex providing basketball, badminton, futsal, and padel courts within a single venue.",

    images: [
      "https://images.unsplash.com/photo-1517649763962-0c623066013b",
      "https://images.unsplash.com/photo-1546519638-68e109498ffc",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
    ],

    rating: 4.9,
    price: 275000,

    facilities: ["Wifi", "Parking", "Shower"],
    courts: [
      {
        id: 1,
        name: "Court A",
        price: 300000,
      },

      {
        id: 2,
        name: "Court B",
        price: 275000,
      },

      {
        id: 3,
        name: "Court C",
        price: 250000,
      },
    ],
  },
];

import {
  FaBasketballBall,
  FaFutbol,
} from "react-icons/fa";

import { GiTennisRacket } from "react-icons/gi";

const categories = [
  {
    icon: FaBasketballBall,
    name: "Basketball",
  },
  {
    icon: FaFutbol,
    name: "Futsal",
  },
  {
    icon: GiTennisRacket,
    name: "Padel",
  },
  {
    icon: GiTennisRacket,
    name: "Badminton",
  },
];

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {categories.map((item) => (
        <button
          key={item.name}
          className="
            group

            rounded-3xl
            border
            border-slate-100

            bg-white

            p-6

            transition-all

            hover:-translate-y-1
            hover:shadow-xl
          "
        >
          <item.icon
            size={32}
            className="
              mx-auto
              transition-transform
              group-hover:scale-110
            "
          />

          <p
            className="
              mt-4
              font-medium
            "
          >
            {item.name}
          </p>
        </button>
      ))}
    </div>
  );
}
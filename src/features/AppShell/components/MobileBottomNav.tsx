import { NavLink } from "react-router";

import {
  FaHome,
  FaMapMarkerAlt,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";

const items = [
  {
    label: "Home",
    path: "/app/dashboard",
    icon: FaHome,
  },
  {
    label: "Venues",
    path: "/app/venues",
    icon: FaMapMarkerAlt,
  },
  {
    label: "Community",
    path: "/app/community",
    icon: FaUsers,
  },
  {
    label: "Bookings",
    path: "/app/bookings",
    icon: FaCalendarAlt,
  },
];

export default function MobileBottomNav() {
  return (
    <nav
      className="
        fixed
        bottom-4
        left-4
        right-4

        z-50

        lg:hidden
      "
    >
      <div
        className="
          flex
          items-center
          justify-around

          rounded-3xl

          bg-slate-950/95

          p-2

          shadow-2xl
          backdrop-blur-xl
        "
      >
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
            >
              {({ isActive }) => (
                <div
                  className={`
                    flex
                    flex-col
                    items-center

                    rounded-2xl

                    px-4
                    py-2

                    transition-all

                    ${
                      isActive
                        ? "bg-lime-400 text-black"
                        : "text-slate-400"
                    }
                  `}
                >
                  <Icon className="text-lg" />

                  {isActive && (
                    <span className="mt-1 text-[10px]">
                      {item.label}
                    </span>
                  )}
                </div>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
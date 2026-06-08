import { NavLink } from "react-router";
import { FaSignOutAlt } from "react-icons/fa";

import { navigation } from "../constants/navigation";

export default function Sidebar() {
  return (
    <aside
      className="
    hidden
    lg:flex

    fixed
    left-0
    top-0

    h-screen
    w-72

    flex-col

    bg-slate-950
    text-white

    p-6
  "
    >
      {/* Logo */}
      <div>
        <div>
          <img
            src="/arena-hub.png"
            className="h-full w-full object-cover"
            alt=""
          />
        </div>

        <p className="mt-2 text-sm text-slate-400">Discover. Book. Play.</p>
      </div>

      {/* Navigation */}
      <nav className="mt-12 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                flex
                items-center
                gap-3

                rounded-2xl
                px-4
                py-3

                transition-all
                ${
                  isActive
                    ? "bg-lime-400 text-black font-semibold"
                    : "hover:bg-white/10"
                }
                `
              }
            >
              <Icon />

              {item.label}
            </NavLink>
          );
        })}
      </nav>

      {/* User */}
      <div className="mt-auto">
        <div
          className="
            mb-6
            rounded-2xl
            bg-white/5
            p-4
          "
        >
          <p className="font-semibold">Muhammad Rifqi</p>

          <p className="text-sm text-slate-400">Player</p>
        </div>

        <button
          className="
            flex
            items-center
            gap-3

            text-red-400
          "
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </aside>
  );
}

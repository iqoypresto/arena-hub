import { useState } from "react";
import { Link, NavLink } from "react-router";

import {
  FaBars,
  FaTimes,
} from "react-icons/fa";

import Button from "../ui/Button";

const navItems = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Services",
    path: "/services",
  },
  {
    name: "Teams",
    path: "/teams",
  },
  {
    name: "Community",
    path: "/community",
  },
];

export default function Navbar() {
  const [open, setOpen] =
    useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link
          to="/"
          className="h-full py-4"
        >
          <img src="/arena-hub.png" className="h-full w-full object-cover" alt="" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-lime-400"
                  : "text-slate-300 transition hover:text-white"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/login">
            <Button>
              Login
            </Button>
          </Link>
        </div>

        <button
          onClick={() =>
            setOpen(!open)
          }
          className="text-2xl text-white md:hidden"
        >
          {open ? (
            <FaTimes />
          ) : (
            <FaBars />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-slate-950 md:hidden">
          <div className="flex flex-col p-6">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() =>
                  setOpen(false)
                }
                className="border-b border-white/10 py-4 text-slate-300"
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/login"
              onClick={() =>
                setOpen(false)
              }
              className="mt-4"
            >
              <Button className="w-full">
                Login
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
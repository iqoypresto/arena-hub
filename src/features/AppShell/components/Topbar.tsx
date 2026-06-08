import { FaBell } from "react-icons/fa";
import { useLocation } from "react-router";

const pageConfig = {
  "/app/dashboard": {
    title: "Welcome Back 👋",
    subtitle: "Ready to play today?",
  },

  "/app/community": {
    title: "Community",
    subtitle: "Connect with players and share experiences.",
  },

  "/app/create-post": {
    title: "Create Post",
    subtitle: "Share your sports journey with the ArenaHub community.",
  },

  "/app/venues": {
    title: "Explore Venues",
    subtitle: "Find the perfect venue for your next game.",
  },

  "/app/settings": {
    title: "Settings",
    subtitle: "Manage your account preferences.",
  },

  "/app/profile": {
    title: "Profile",
    subtitle: "View and manage your profile.",
  },
};

export default function Topbar() {
  const { pathname } = useLocation();

  const page =
    pageConfig[pathname as keyof typeof pageConfig] ?? {
      title: "ArenaHub",
      subtitle: "Discover. Book. Play.",
    };

  return (
    <header
      className="
        mb-8
        flex
        items-center
        justify-between
      "
    >
      <div>
        <h2
          className="
            text-2xl
            font-bold
          "
        >
          {page.title}
        </h2>

        <p className="text-slate-500">
          {page.subtitle}
        </p>
      </div>

      <button
        className="
          flex
          h-12
          w-12
          items-center
          justify-center

          rounded-full
          bg-white

          shadow-sm
        "
      >
        <FaBell />
      </button>
    </header>
  );
}
import { Link } from "react-router";

import { Button } from "../../../components/ui";

export default function JoinCommunityBanner() {
  return (
    <section
      className="
        relative
        overflow-hidden

        rounded-4xl

        bg-linear-to-r
        from-slate-950
        to-slate-800

        p-8

        text-white
      "
    >
      <div
        className="
          absolute
          right-0
          top-0

          h-48
          w-48

          rounded-full

          bg-lime-400/20

          blur-3xl
        "
      />

      <div className="relative z-10">
        <h2
          className="
            text-3xl
            font-black
          "
        >
          Join The ArenaHub Community
        </h2>

        <p
          className="
            mt-3
            max-w-lg

            text-slate-300
          "
        >
          Create posts, connect with
          players, and organize matches.
        </p>

        <div className="mt-6 flex gap-4">
          <Link to="/login">
            <Button>
              Login
            </Button>
          </Link>

          <Link to="/register">
            <Button variant="outline">
              Register
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
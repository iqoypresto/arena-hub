import { Link } from "react-router";

import { Button } from "../../../components/ui";

export default function HeroBanner() {
  return (
    <section
      className="
        relative
        overflow-hidden

        rounded-4xl

        bg-linear-to-r
        from-slate-950
        via-slate-900
        to-slate-800

        p-8
        lg:p-12

        text-white
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -right-20
          -top-20

          h-64
          w-64

          rounded-full
          bg-lime-400/20
          blur-3xl
        "
      />

      <div className="relative z-10">
        <span
          className="
            rounded-full
            bg-white/10

            px-4
            py-2

            text-sm
          "
        >
          ArenaHub Sports Platform
        </span>

        <h1
          className="
            mt-6

            max-w-2xl

            text-4xl
            font-black

            leading-tight

            lg:text-6xl
          "
        >
          Ready For
          <br />
          Your Next Match?
        </h1>

        <p
          className="
            mt-6

            max-w-xl

            text-slate-300
          "
        >
          Discover premium sports venues,
          connect with players, and book
          your next game in seconds.
        </p>

        <Link to="/app/venues">
          <Button
            size="lg"
            className="mt-8"
          >
            Explore Venues
          </Button>
        </Link>
      </div>
    </section>
  );
}
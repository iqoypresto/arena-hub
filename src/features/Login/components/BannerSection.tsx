export default function BannerSection() {
  return (
    <div
      className="
            relative
            hidden
            overflow-hidden
            bg-slate-950
            lg:flex
            lg:flex-col
            lg:justify-between
            p-12
          "
    >
      {/* Logo */}
      <div className="w-56">
        <img
          src="/arena-hub.png"
          className="w-full h-full object-cover"
          alt=""
        />
      </div>

      {/* Main Content */}
      <div className="max-w-xl">
        <span
          className="
                rounded-full
                bg-white/10
                px-4
                py-2
                text-sm
                text-lime-400
              "
        >
          Sports Booking Platform
        </span>

        <h2
          className="
                mt-6
                text-6xl
                font-black
                leading-tight
                text-white
              "
        >
          Discover.
          <br />
          Book.
          <br />
          Play.
        </h2>

        <p
          className="
                mt-6
                text-lg
                leading-relaxed
                text-slate-300
              "
        >
          Find sports venues, connect with players, and share your sports
          journey in one platform.
        </p>
      </div>

      {/* Statistics */}
      <div className="flex gap-12">
        <div>
          <h3 className="text-3xl font-bold text-white">500+</h3>

          <p className="text-slate-400">Sports Venues</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">10K+</h3>

          <p className="text-slate-400">Active Players</p>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-white">25K+</h3>

          <p className="text-slate-400">Bookings</p>
        </div>
      </div>

      {/* Decorative Glow */}
      <div
        className="
              absolute
              -right-32
              top-1/2
              h-80
              w-80
              -translate-y-1/2
              rounded-full
              bg-lime-500/20
              blur-3xl
            "
      />
    </div>
  );
}

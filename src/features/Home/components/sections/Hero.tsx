import { motion } from "framer-motion";
import Button from "../../../../components/ui/Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950">
      {/* Blur Background */}
      <div className="absolute left-0 top-0 h-125 w-125 rounded-full bg-lime-500/20 blur-[120px]" />

      <div className="absolute right-0 top-20 h-100 w-100 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="container-custom relative z-10">
        <div className="grid min-h-[90vh] items-center gap-16 py-20 lg:grid-cols-2">
          {/* Left */}
          <div>
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-2 text-sm text-lime-400">
                ⚡ #1 Sports Booking Platform
              </div>

              <h1 className="mt-6 text-6xl font-black leading-none text-white md:text-8xl">
                DISCOVER.
                <br />
                BOOK.
                <br />
                <span className="text-lime-400">
                  PLAY.
                </span>
              </h1>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-400">
                ArenaHub membantu kamu menemukan,
                memesan, dan bermain di venue olahraga
                terbaik secara instan.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Button>
                  Explore Venue
                </Button>

                <Button variant="secondary">
                  Watch Demo
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-12 flex flex-wrap gap-10">
                <Stat
                  value="50K+"
                  label="Players"
                />

                <Stat
                  value="500+"
                  label="Venues"
                />

                <Stat
                  value="20K+"
                  label="Bookings"
                />
              </div>
            </motion.div>
          </div>

          {/* Right */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1546519638-68e109498ffc"
              alt="Sports"
              className="rounded-4xl object-cover shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            />

            {/* Card 1 */}
            <div className="absolute -left-6 top-10 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
              <p className="text-sm text-slate-300">
                Today's Booking
              </p>

              <h3 className="text-2xl font-bold text-white">
                1,284
              </h3>
            </div>

            {/* Card 2 */}
            <div className="absolute -bottom-6 right-0 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
              <p className="text-sm text-slate-300">
                Active Players
              </p>

              <h3 className="text-2xl font-bold text-lime-400">
                50K+
              </h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div>
      <h3 className="text-3xl font-black text-white">
        {value}
      </h3>

      <p className="mt-1 text-slate-500">
        {label}
      </p>
    </div>
  );
}
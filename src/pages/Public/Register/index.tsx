import { Link } from "react-router";
import { motion } from "framer-motion";

import {
  Button,
  FormField,
  Input,
  PasswordInput,
  Select,
} from "../../../components/ui";

export default function Register() {
  return (
    <section className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ==========================================
            LEFT SIDE
        ========================================== */}
        <div
          className="
            hidden
            bg-slate-950
            p-12
            lg:flex
            lg:flex-col
            lg:justify-between
          "
        >
          {/* Logo */}
          <h1 className="text-4xl font-black text-white">
            Arena
            <span className="text-lime-400">Hub</span>
          </h1>

          {/* Hero */}
          <div>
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
              Join The Community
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
              Start Your
              <br />
              Sports Journey.
            </h2>

            <p
              className="
                mt-6
                max-w-lg
                text-lg
                text-slate-300
              "
            >
              Book venues, discover players, and grow your sports community with
              ArenaHub.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-10">
            <div>
              <h3 className="text-3xl font-bold text-white">500+</h3>

              <p className="text-slate-400">Venues</p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white">10K+</h3>

              <p className="text-slate-400">Players</p>
            </div>
          </div>
        </div>

        {/* ==========================================
            RIGHT SIDE
        ========================================== */}
        <div
          className="
            flex
            items-center
            justify-center
            p-6
            lg:p-12
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              w-full
              max-w-md
            "
          >
            {/* Mobile Logo */}
            <div className="mb-8 text-center lg:hidden">
              <h1 className="text-4xl font-black">ArenaHub</h1>

              <p className="mt-2 text-slate-500">Discover. Book. Play.</p>
            </div>

            {/* Card */}
            <div
              className="
                rounded-4xl
                bg-white
                p-8
                shadow-xl
              "
            >
              <h2
                className="
                  text-4xl
                  font-black
                  text-slate-900
                "
              >
                Create Account
              </h2>

              <p className="mt-3 text-slate-500">Join ArenaHub today.</p>

              <form className="mt-8 space-y-6">
                {/* Full Name */}
                <FormField label="Full Name" required>
                  <Input placeholder="John Doe" />
                </FormField>

                {/* Email */}
                <FormField label="Email" required>
                  <Input type="email" placeholder="john@example.com" />
                </FormField>

                {/* Role */}
                <FormField label="Account Type" required>
                  <Select>
                    <option value="">Select Role</option>

                    <option value="player">Player</option>

                    <option value="owner">Venue Owner</option>
                  </Select>
                </FormField>

                {/* Password */}
                <FormField label="Password" required>
                  <PasswordInput placeholder="Create password" />
                </FormField>

                {/* Confirm Password */}
                <FormField label="Confirm Password" required>
                  <PasswordInput placeholder="Confirm password" />
                </FormField>

                {/* Submit */}
                <Button className="w-full" size="lg">
                  Create Account
                </Button>
              </form>

              {/* Footer */}
              <p
                className="
                  mt-8
                  text-center
                  text-sm
                  text-slate-600
                "
              >
                Already have an account?
                <Link
                  to="/login"
                  className="
                    ml-1
                    font-semibold
                    text-lime-600
                    hover:underline
                  "
                >
                  Sign In
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

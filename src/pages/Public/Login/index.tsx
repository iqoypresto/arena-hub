import { Link } from "react-router";

import {
  Button,
  Input,
  PasswordInput,
  FormField,
} from "../../../components/ui";
import FadeIn from "../../../components/animations/FadeIn";
import BannerSection from "../../../features/Login/components/BannerSection";

export default function Login() {
  return (
    <section className="min-h-screen bg-slate-50">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* ==================================================
            LEFT SIDE
            Branding & Marketing Content
        ================================================== */}
        <BannerSection />

        {/* ==================================================
            RIGHT SIDE
            Login Form
        ================================================== */}
        <div
          className="
            flex
            items-center
            justify-center
            p-6
            lg:p-12
          "
        >
          <FadeIn>
            {/* Mobile Logo */}
            <div className="mb-8 text-center lg:hidden">
              <h1
                className="
                  text-4xl
                  font-black
                "
              >
                ArenaHub
              </h1>

              <p className="mt-2 text-slate-500">Discover. Book. Play.</p>
            </div>

            {/* Login Card */}
            <div
              className="
                rounded-4xl
                bg-white
                p-8
                shadow-xl
              "
            >
              {/* Header */}
              <div>
                <h2
                  className="
                    text-4xl
                    font-black
                    text-slate-900
                  "
                >
                  Welcome Back
                </h2>

                <p className="mt-3 text-slate-500">
                  Sign in to continue your sports journey.
                </p>
              </div>

              {/* Form */}
              <form className="mt-8 space-y-6">
                {/* Email */}
                <FormField label="Email" required>
                  <Input type="email" placeholder="Enter your email" />
                </FormField>

                {/* Password */}
                <FormField label="Password" required>
                  <PasswordInput placeholder="Enter your password" />
                </FormField>

                {/* Remember & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      className="
                        h-4
                        w-4
                        rounded
                      "
                    />

                    <span className="text-sm text-slate-600">Remember me</span>
                  </label>

                  <button
                    type="button"
                    className="
                      text-sm
                      font-medium
                      text-lime-600
                      hover:underline
                    "
                  >
                    Forgot Password?
                  </button>
                </div>

                {/* Submit Button */}
                <Button className="w-full">Sign In</Button>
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
                Don't have an account?
                <Link
                  to="/register"
                  className="
                    ml-1
                    font-semibold
                    text-lime-600
                    hover:underline
                  "
                >
                  Register
                </Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router";

import { FaInstagram, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import Button from "../ui/Button";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="container-custom py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <img src="/arena-hub.png" alt="" />

            <p className="mt-4 text-slate-400">Discover. Book. Play.</p>

            <p className="mt-4 text-sm text-slate-500">
              Platform booking olahraga modern untuk pemain dan pemilik venue.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-bold">Product</h3>

            <div className="mt-4 space-y-3">
              <Link
                to="/services"
                className="block text-slate-400 hover:text-lime-400"
              >
                Services
              </Link>

              <Link
                to="/community"
                className="block text-slate-400 hover:text-lime-400"
              >
                Community
              </Link>

              <Link to="/" className="block text-slate-400 hover:text-lime-400">
                Venues
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-bold">Company</h3>

            <div className="mt-4 space-y-3">
              <Link
                to="/about"
                className="block text-slate-400 hover:text-lime-400"
              >
                About
              </Link>

              <Link
                to="/teams"
                className="block text-slate-400 hover:text-lime-400"
              >
                Team
              </Link>

              <Link
                to="/login"
                className="block text-slate-400 hover:text-lime-400"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-bold">Connect</h3>

            <div className="mt-4 flex gap-4 text-xl">
              <a href="#" className="transition hover:text-lime-400">
                <FaInstagram />
              </a>

              <a href="#" className="transition hover:text-lime-400">
                <FaLinkedin />
              </a>

              <a href="#" className="transition hover:text-lime-400">
                <FaGithub />
              </a>

              <a href="#" className="transition hover:text-lime-400">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-20 rounded-4xl bg-white/5 p-10 text-center">
          <h2 className="text-4xl font-black">Ready To Play?</h2>

          <p className="mt-4 text-slate-400">
            Temukan venue olahraga favoritmu hanya dalam beberapa klik.
          </p>

          <div className="mt-8">
            <Button>Explore Venues</Button>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-6 text-center text-sm text-slate-500">
          © 2026 ArenaHub. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

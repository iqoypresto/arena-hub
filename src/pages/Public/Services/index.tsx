import { useState } from "react";

import ServiceCard from "../../../components/cards/ServiceCard";

import { playerServices, ownerServices } from "../../../features/Services/data/services";
import { SectionHeader } from "../../../components/ui";
import PageTransition from "../../../components/layout/PageTransition";
import FadeIn from "../../../components/animations/FadeIn";

export default function Services() {
  const [mode, setMode] = useState<"player" | "owner">("player");

  const services = mode === "player" ? playerServices : ownerServices;

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-6 py-20">
        <FadeIn>
          <SectionHeader
            badge="Services"
            title="Solutions For Players & Venues"
            description="Layanan lengkap untuk memudahkan aktivitas olahraga."
          />
        </FadeIn>

        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={() => setMode("player")}
            className={`rounded-xl px-5 py-3 ${
              mode === "player" ? "bg-lime-400" : "bg-white"
            }`}
          >
            Untuk Pemain
          </button>

          <button
            onClick={() => setMode("owner")}
            className={`rounded-xl px-5 py-3 ${
              mode === "owner" ? "bg-lime-400" : "bg-white"
            }`}
          >
            Untuk Venue Owner
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>

        <div className="mt-24 rounded-3xl bg-slate-950 p-10 text-white">
          <h2 className="text-3xl font-black">Paket Untuk Venue Owner</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <PricingCard title="Starter" price="299K" />

            <PricingCard title="Pro" price="599K" highlight />

            <PricingCard title="Enterprise" price="Custom" />
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function PricingCard({
  title,
  price,
  highlight,
}: {
  title: string;
  price: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl p-6 ${
        highlight ? "bg-lime-400 text-black" : "bg-white text-black"
      }`}
    >
      <h3 className="text-xl font-bold">{title}</h3>

      <p className="mt-4 text-3xl font-black">Rp {price}</p>
    </div>
  );
}

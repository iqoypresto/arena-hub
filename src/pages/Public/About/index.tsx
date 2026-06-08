import FadeIn from "../../../components/animations/FadeIn";
import ValueCard from "../../../components/cards/ValueCard";
import PageTransition from "../../../components/layout/PageTransition";
import { SectionHeader } from "../../../components/ui";
import { timeline } from "../../../features/About/data/timeline";
import { values } from "../../../features/About/data/values";

export default function About() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <FadeIn>
            <SectionHeader
              badge="About Us"
              title="Building The Future Of Sports Booking"
              description="ArenaHub lahir dari kebutuhan akan sistem booking olahraga yang modern dan mudah digunakan."
              align="left"
            />
          </FadeIn>

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt=""
            className="rounded-3xl"
          />
        </div>

        <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
          <StatCard value="2022" label="Tahun Berdiri" />
          <StatCard value="500+" label="Partner Venue" />
          <StatCard value="10+" label="Kategori" />
          <StatCard value="50K+" label="Pengguna" />
        </div>

        <div className="mt-24">
          <h2 className="text-4xl font-black">Our Story</h2>

          <div className="mt-10 space-y-8">
            {timeline.map((item) => (
              <div key={item.year} className="border-l-2 border-lime-400 pl-6">
                <span className="font-bold text-lime-500">{item.year}</span>

                <h3 className="mt-1 text-xl font-bold">{item.title}</h3>

                <p className="mt-2 text-slate-500">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24 grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8">
            <h3 className="text-2xl font-bold">Visi</h3>

            <p className="mt-4 text-slate-500">
              Menjadi platform olahraga nomor satu di Asia Tenggara.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-8">
            <h3 className="text-2xl font-bold">Misi</h3>

            <ul className="mt-4 space-y-3 text-slate-500">
              <li>• Mempermudah akses olahraga</li>
              <li>• Membantu venue berkembang</li>
              <li>• Membangun komunitas aktif</li>
            </ul>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-4xl font-black">Nilai Kami</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {values.map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-3xl bg-white p-6 text-center shadow-sm">
      <h3 className="text-3xl font-black text-lime-500">{value}</h3>

      <p className="mt-2 text-slate-500">{label}</p>
    </div>
  );
}

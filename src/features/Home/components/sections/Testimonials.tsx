import SectionHeader from "../../../../components/ui/SectionHeader";

const testimonials = [
  {
    name: "Raka",
    text: "Booking lapangan jadi sangat mudah.",
  },
  {
    name: "Dinda",
    text: "Banyak pilihan venue berkualitas.",
  },
  {
    name: "Bagas",
    text: "UI modern dan proses cepat.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          badge="Testimonials"
          title="Trusted By Thousands"
          description="Pengalaman pemain dan pemilik venue menggunakan ArenaHub."
          theme="dark"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-800 p-6"
            >
              <h4 className="font-bold">{item.name}</h4>

              <p className="mt-3 text-slate-300">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

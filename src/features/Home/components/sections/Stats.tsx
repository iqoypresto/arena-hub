const stats = [
  {
    value: "500+",
    label: "Venue Terdaftar",
  },
  {
    value: "20K+",
    label: "Total Booking",
  },
  {
    value: "10+",
    label: "Kategori Olahraga",
  },
  {
    value: "50K+",
    label: "Pengguna Aktif",
  },
];

export default function Stats() {
  return (
    <section className="py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 md:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl bg-white p-6 text-center shadow-sm"
          >
            <h3 className="text-4xl font-black text-lime-500">
              {item.value}
            </h3>

            <p className="mt-2 text-slate-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
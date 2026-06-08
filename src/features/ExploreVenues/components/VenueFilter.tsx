const categories = [
  "All",
  "Basketball",
  "Futsal",
  "Padel",
  "Badminton",
];

export default function VenueFilter() {
  return (
    <div className="flex flex-wrap gap-3">
      {categories.map((category) => (
        <button
          key={category}
          className="
            rounded-full
            border
            border-slate-200
            px-4
            py-2
            text-sm
            font-medium
            hover:border-lime-400
            hover:text-lime-600
          "
        >
          {category}
        </button>
      ))}
    </div>
  );
}
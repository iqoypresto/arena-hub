import { categories } from "../data/posts";

interface Props {
  selected: string;
  onSelect: (value: string) => void;
}

export default function CategorySidebar({ selected, onSelect }: Props) {
  return (
    <div className="sticky top-24 space-y-2">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.name)}
          className={`
            flex
            w-full
            items-center
            gap-3
            rounded-2xl
            px-4
            py-3
            transition
            ${
              selected === category.name
                ? "bg-lime-400 text-black"
                : "hover:bg-slate-100"
            }
          `}
        >
          <span>{category.icon}</span>

          {category.name}
        </button>
      ))}
    </div>
  );
}

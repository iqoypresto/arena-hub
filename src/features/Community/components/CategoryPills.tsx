import { categories } from "../data/posts";

interface Props {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryPills({
  selected,
  onSelect,
}: Props) {
  return (
    
    <div
      className="
        flex
        gap-3
        overflow-x-auto
      "
    >
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelect(category.name)}
          className={`
            whitespace-nowrap
            rounded-full
            px-5
            py-2.5

            text-sm
            font-medium

            transition-all

            ${
              selected === category.name
                ? "bg-lime-400 text-black"
                : "bg-white border border-slate-200"
            }
          `}
        >
          {category.icon}
          <span className="ml-2">
            {category.name}
          </span>
        </button>
      ))}
    </div>
  );
}
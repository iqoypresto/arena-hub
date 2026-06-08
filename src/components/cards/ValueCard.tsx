import { type IconType } from "react-icons";

interface ValueCardProps {
  title: string;
  description: string;
  icon: IconType;
}

export default function ValueCard({
  title,
  description,
  icon: Icon,
}: ValueCardProps) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <Icon
        size={24}
        className="text-lime-500"
      />

      <h3 className="mt-4 text-lg font-bold">
        {title}
      </h3>

      <p className="mt-2 text-slate-500">
        {description}
      </p>
    </div>
  );
}
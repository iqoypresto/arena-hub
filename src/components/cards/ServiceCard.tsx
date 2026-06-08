import { type IconType } from "react-icons";
import Card from "../ui/Card";

interface Props {
  title: string;
  description: string;
  icon: IconType;
}

export default function ServiceCard({
  title,
  description,
  icon: Icon,
}: Props) {
  return (
    <Card>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-50">
        <Icon
          size={24}
          className="text-lime-500"
        />
      </div>

      <h3 className="mt-6 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-3 leading-relaxed text-slate-500">
        {description}
      </p>
    </Card>
  );
}
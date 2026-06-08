import { type IconType } from "react-icons";
import Card from "../../../../components/ui/Card";

interface Props {
  title: string;
  icon: IconType;
}

export default function CategoryCard({ title, icon: Icon }: Props) {
  return (
    <Card className="flex flex-col items-center text-center">
      <div className="flex justify-center">
        <div
          className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-lime-50
          text-lime-500
        "
        >
          <Icon size={28} />
        </div>
      </div>

      <h3 className="mt-5 text-lg font-bold">{title}</h3>

      <p className="mt-2 text-sm text-slate-500">Explore available venues</p>
    </Card>
  );
}

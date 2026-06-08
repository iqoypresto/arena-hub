import { FaMapMarkerAlt } from "react-icons/fa";
import { FaStar } from "react-icons/fa";

interface Props {
  name: string;
  location: string;
  rating: number;
  description: string;
}

export default function VenueInfo({
  name,
  location,
  rating,
  description,
}: Props) {
  return (
    <div>
      <h1
        className="
          text-4xl
          font-black
        "
      >
        {name}
      </h1>

      <div
        className="
          mt-4
          flex
          flex-wrap
          gap-4
        "
      >
        <div className="flex items-center gap-2">
          <FaStar />

          {rating}
        </div>

        <div className="flex items-center gap-2">
          <FaMapMarkerAlt />

          {location}
        </div>
      </div>

      <p
        className="
          mt-6
          leading-relaxed
          text-slate-600
        "
      >
        {description}
      </p>
    </div>
  );
}
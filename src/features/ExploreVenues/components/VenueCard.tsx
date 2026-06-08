import { FaStar } from "react-icons/fa";
import {Link} from "react-router";
import type { Venue } from "../../VenueDetail/types"; 
import { Button } from "../../../components/ui";

interface VenueCardProps {
  venue: Venue;
}

export default function VenueCard({ venue }: VenueCardProps) {
  return (
    <div
      className="
        overflow-hidden
        rounded-3xl
        bg-white
        shadow-sm
        transition
        hover:-translate-y-1
        hover:shadow-lg
      "
    >
      <img
        src={venue.images[0]}
        alt={venue.name}
        className="
          h-52
          w-full
          object-cover
        "
      />

      <div className="p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{venue.name}</h3>

          <span
            className="
              flex
              items-center
              gap-1
              text-sm
            "
          >
            <FaStar className="text-yellow-500" />
            {venue.rating}
          </span>
        </div>

        <p className="mt-2 text-slate-500">{venue.location}</p>

        <p className="mt-1 text-slate-500">{venue.category}</p>

        <div className="mt-5 flex items-center justify-between">
          <p className="font-bold">Rp {venue.price.toLocaleString("id-ID")}</p>
          
          <Link to={`/app/venues/${venue.id}`}>
            <Button size="sm">View Detail</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

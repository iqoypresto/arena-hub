import VenueCard from "./VenueCard";

import { venues } from "../../VenueDetail/data"; 

export default function VenueList() {
  return (
    <div
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-3
      "
    >
      {venues.map((venue) => (
        <VenueCard
          key={venue.id}
          venue={venue}
        />
      ))}
    </div>
  );
}
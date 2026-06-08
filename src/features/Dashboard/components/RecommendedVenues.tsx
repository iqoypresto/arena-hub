import VenueCard from "../../ExploreVenues/components/VenueCard";

import { venues } from "../../VenueDetail/data";

export default function RecommendedVenues() {
  return (
    <div>
      <h2
        className="
          mb-6
          text-2xl
          font-black
        "
      >
        Recommended Venues
      </h2>

      <div className="grid gap-6">
        {venues.slice(0, 2).map((venue) => (
          <VenueCard
            key={venue.id}
            venue={venue}
          />
        ))}
      </div>
    </div>
  );
}
import { useParams } from "react-router";

import VenueGallery from "../../../features/VenueDetail/components/VenueGallery";
import VenueInfo from "../../../features/VenueDetail/components/VenueInfo";
import FacilityList from "../../../features/VenueDetail/components/FacilityList";

import { venues } from "../../../features/VenueDetail/data";
import BookingWidget from "../../../features/Booking/components/BookingWidget";

export default function VenueDetail() {
  const { id } = useParams();

  const venue = venues.find((item) => item.id === Number(id));

  if (!venue) {
    return <div>Venue Not Found</div>;
  }

  return (
    <div>
      <VenueGallery images={venue.images} />

      <div
        className="
          mt-10
          grid
          gap-10

          lg:grid-cols-[1fr_400px]
        "
      >
        <div>
          <VenueInfo
            name={venue.name}
            location={venue.location}
            rating={venue.rating}
            description={venue.description}
          />

          <FacilityList facilities={venue.facilities} />
        </div>

        <BookingWidget
          venueId={venue.id}
          venueName={venue.name}
          courts={venue.courts}
        />
      </div>
    </div>
  );
}

import SearchVenue from "../../../features/ExploreVenues/components/SearchVenue";
import VenueFilter from "../../../features/ExploreVenues/components/VenueFilter";
import VenueList from "../../../features/ExploreVenues/components/VenueList";

export default function ExploreVenues() {
  return (
    <section className="min-h-screen bg-slate-50 space-y-10">

        {/* Search */}
        <div className="mt-8">
          <SearchVenue />
        </div>

        {/* Categories */}
        <div className="mt-6">
          <VenueFilter />
        </div>

        {/* Venue Grid */}
        <div className="mt-10">
          <VenueList />
        </div>
      
    </section>
  );
}

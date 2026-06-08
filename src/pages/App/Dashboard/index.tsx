import HeroBanner from "../../../features/Dashboard/components/HeroBanner";
import CategoryGrid from "../../../features/Dashboard/components/CategoryGrid";
import RecommendedVenues from "../../../features/Dashboard/components/RecommendedVenues";
import UpcomingBooking from "../../../features/Dashboard/components/UpcomingBooking";
import CommunityPreview from "../../../features/Dashboard/components/CommunityPreview";

export default function Dashboard() {
  return (
    <div className="space-y-10">

      <HeroBanner />

      <CategoryGrid />

      <section
        className="
          grid
          gap-6

          lg:grid-cols-[1fr_350px]
        "
      >
        <RecommendedVenues />

        <UpcomingBooking />
      </section>

      <CommunityPreview />
    </div>
  );
}
import CategoryCard from "../cards/CategoryCard";

import { FaBasketballBall, FaFutbol, FaTableTennis } from "react-icons/fa";

import { GiTennisBall, GiShuttlecock } from "react-icons/gi";
import SectionHeader from "../../../../components/ui/SectionHeader";
import FadeIn from "../../../../components/animations/FadeIn";
import StaggerContainer from "../../../../components/animations/StaggerContainer";
import StaggerItem from "../../../../components/animations/StaggerItem";

const categories = [
  {
    title: "Basketball",
    icon: FaBasketballBall,
  },
  {
    title: "Futsal",
    icon: FaFutbol,
  },
  {
    title: "Badminton",
    icon: GiShuttlecock,
  },
  {
    title: "Padel",
    icon: FaTableTennis,
  },
  {
    title: "Tennis",
    icon: GiTennisBall,
  },
];

export default function Categories() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeader
            badge="Sports"
            title="Explore Sports Categories"
            description="Temukan berbagai pilihan olahraga sesuai kebutuhanmu."
          />
        </FadeIn>

        <StaggerContainer>
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {categories.map((item) => (
              <StaggerItem key={item.title}>
                <CategoryCard {...item} />
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}

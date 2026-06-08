import { FaCheckCircle } from "react-icons/fa";
import SectionHeader from "../../../../components/ui/SectionHeader";
import FadeIn from "../../../../components/animations/FadeIn";
import StaggerContainer from "../../../../components/animations/StaggerContainer";
import StaggerItem from "../../../../components/animations/StaggerItem";

const features = [
  "Cari lapangan cepat",
  "Cek jadwal real-time",
  "Booking instan",
  "Pembayaran aman",
  "Review venue",
  "Komunitas olahraga aktif",
];

export default function Features() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
        <img
          src="https://images.unsplash.com/photo-1517649763962-0c623066013b"
          alt=""
          className="rounded-3xl"
        />

        <div>
          <FadeIn>
            <SectionHeader
              badge="Why ArenaHub"
              title="Everything You Need To Play"
              description="Booking venue, kelola jadwal, dan bangun komunitas olahraga dalam satu platform."
            />
          </FadeIn>

          <StaggerContainer>
            <div className="mt-8 space-y-4">
              {features.map((feature) => (
                <StaggerItem key={feature}>
                  <div className="flex items-center gap-3">
                    <FaCheckCircle className="text-lime-500" />

                    <span>{feature}</span>
                  </div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

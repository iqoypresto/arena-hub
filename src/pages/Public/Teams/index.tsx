import TeamCard from "../../../components/cards/TeamCard";
import SectionHeader from "../../../components/ui/SectionHeader";
import { useTeams } from "../../../features/Teams/hooks/useTeams";
import TeamCardSkeleton from "../../../components/skeletons/TeamCardSkeleton";
import FadeIn from "../../../components/animations/FadeIn";
import StaggerContainer from "../../../components/animations/StaggerContainer";
import StaggerItem from "../../../components/animations/StaggerItem";
import PageTransition from "../../../components/layout/PageTransition";
import Button from "../../../components/ui/Button";

export default function Teams() {
  const { teams, loading } = useTeams();

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-6 py-20">
        <FadeIn>
          <SectionHeader
            badge="Our Team"
            title="Meet The People Behind ArenaHub"
            description="Talenta terbaik yang membangun pengalaman olahraga digital."
          />
        </FadeIn>

        {loading ? (
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <TeamCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <StaggerContainer>
            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {teams.map((team, index) => (
                <StaggerItem key={index}>
                  <TeamCard team={team} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        )}

        <div className="mt-16 rounded-3xl bg-slate-950 p-10 text-center text-white">
          <h2 className="text-3xl font-black">Bergabung Dengan Tim Kami</h2>

          <p className="mt-4 text-slate-400">
            Mari ciptakan masa depan olahraga bersama ArenaHub.
          </p>

          <Button className="mt-6">Lihat Lowongan</Button>
        </div>
      </section>
    </PageTransition>
  );
}

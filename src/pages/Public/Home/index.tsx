import PageTransition from "../../../components/layout/PageTransition";
import Categories from "../../../features/Home/components/sections/Categories";
import CTA from "../../../features/Home/components/sections/CTA";
import Features from "../../../features/Home/components/sections/Features";
import Hero from "../../../features/Home/components/sections/Hero";
// import Stats from "../../features/Home/components/sections/Stats";
import Testimonials from "../../../features/Home/components/sections/Testimonials";


export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Categories />
      <Features />
      <Testimonials />
      <CTA />
    </PageTransition>
  );
}

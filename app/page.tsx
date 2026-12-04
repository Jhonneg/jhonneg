import HomeHero from "@/components/home-hero.client";
import AboutIntro from "@/components/about-intro.client";
import FeaturedProjects from "@/components/featured-projects.server";
import Evidence from "@/components/evidence.client";
import AiLab from "@/components/ai-lab.client";
import { portfolioMetadata } from "@/lib/seo";

export function generateMetadata() {
  return portfolioMetadata("/");
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutIntro />
      <FeaturedProjects />
      <AiLab />
      <Evidence />
    </>
  );
}

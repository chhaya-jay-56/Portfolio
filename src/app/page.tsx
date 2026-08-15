import { Hero } from "@/components/sections/Hero/Hero";
import { Experience } from "@/components/sections/Experience/Experience";
import { Contributions } from "@/components/sections/Contributions/Contributions";
import { GitHubHeatmap } from "@/components/sections/GitHubHeatmap/GitHubHeatmap";
import { TechStack } from "@/components/sections/TechStack/TechStack";
import { Contact } from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Contributions />
      <GitHubHeatmap />
      <TechStack />
      <Contact />
    </>
  );
}

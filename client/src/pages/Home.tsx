import { About } from "@/components/portfolio/About";
import { GridBackground, Spotlight } from "@/components/portfolio/Background";
import { Contact } from "@/components/portfolio/Contact";
import { FeatureExplorer } from "@/components/portfolio/FeatureExplorer";
import { GitHubActivity } from "@/components/portfolio/GitHubActivity";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { NovaeShowcase } from "@/components/portfolio/NovaeShowcase";
import { VervfyShowcase } from "@/components/portfolio/VervfyShowcase";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <GridBackground />
      <Spotlight />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <VervfyShowcase />
        <NovaeShowcase />
        <FeatureExplorer />
        <GitHubActivity />
        <Contact />
      </main>
    </div>
  );
}

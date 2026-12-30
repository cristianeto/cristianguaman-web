import { ParticleStage } from "@/components/motion/particle-stage";
import { About } from "@/features/about/about";
import { Contact } from "@/features/contact/contact";
import { Hero } from "@/features/hero/hero";
import { Portfolio } from "@/features/portfolio/portfolio";
import { Process } from "@/features/services/process";
import { Services } from "@/features/services/services";

export default function Home() {
  return (
    <main id="content" className="bg-blueprint relative flex-1">
      {/* The stage stays with the hero and leaves the screen with it. */}
      <div className="relative">
        <ParticleStage />
        <Hero />
      </div>
      <Portfolio />
      <Services />
      <Process />
      <About />
      <Contact />
    </main>
  );
}

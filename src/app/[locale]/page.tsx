import { ParticleStage } from "@/components/motion/particle-stage";
import { Hero } from "@/features/hero/hero";
import { Portfolio } from "@/features/portfolio/portfolio";
import { Process } from "@/features/services/process";
import { Services } from "@/features/services/services";

export default function Home() {
  return (
    <main className="bg-blueprint relative flex-1">
      {/* The stage stays with these two; it leaves the screen with them. */}
      <div className="relative">
        <ParticleStage />
        <Hero />
        <Portfolio />
      </div>
      <Services />
      <Process />
    </main>
  );
}

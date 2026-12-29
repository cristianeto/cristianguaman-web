import { ParticleStage } from "@/components/motion/particle-stage";
import { Hero } from "@/features/hero/hero";
import { Portfolio } from "@/features/portfolio/portfolio";

export default function Home() {
  return (
    <main className="bg-blueprint relative flex-1">
      <ParticleStage />
      <Hero />
      <Portfolio />
    </main>
  );
}

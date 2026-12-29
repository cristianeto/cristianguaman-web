import { ParticleStage } from "@/components/motion/particle-stage";
import { Hero } from "@/features/hero/hero";

export default function Home() {
  return (
    <main className="bg-blueprint relative flex-1">
      <ParticleStage shape="person" />
      <Hero />
    </main>
  );
}

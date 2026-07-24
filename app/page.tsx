import dynamic from "next/dynamic";
import GlassHero from "@/components/glass-hero";
import InteractiveBackground from "@/components/InteractiveBackground";

const Projects = dynamic(() => import("@/components/Projects"), { ssr: true });
const Experience = dynamic(() => import("@/components/Experience"), { ssr: true });
const Skills = dynamic(() => import("@/components/Skills"), { ssr: true });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: true });

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-banana selection:text-black">
      <InteractiveBackground />
      
      <GlassHero />
      
      <section className="relative z-20">
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </section>
    </main>
  );
}

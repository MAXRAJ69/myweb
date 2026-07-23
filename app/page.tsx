import GlassHero from "@/components/glass-hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import InteractiveBackground from "@/components/InteractiveBackground";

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

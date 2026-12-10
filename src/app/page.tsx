import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { GitHubShowcase } from "@/components/GitHubShowcase";
import { Hero } from "@/components/Hero";
import { HybridEdge } from "@/components/HybridEdge";
import { MediaShowcase } from "@/components/MediaShowcase";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Projects />
        <GitHubShowcase />
        <MediaShowcase />
        <HybridEdge />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

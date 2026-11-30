import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AboutSection } from "@/components/AboutSection";
import { CapabilitiesBento } from "@/components/CapabilitiesBento";
import { PrinciplesGrid } from "@/components/PrinciplesGrid";
import { FeaturedTool } from "@/components/FeaturedTool";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <ProjectsSection />
        <AboutSection />
        <CapabilitiesBento />
        <PrinciplesGrid />
        <FeaturedTool />
        <ContactSection />
      </main>
      <Footer />
      <Reveal />
    </div>
  );
}

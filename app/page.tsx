import AboutSection from "./components/about-section";
import ContactSection from "./components/contact-section";
import Footer from "./components/footer";
import HeroSection from "./components/hero-section";
import Navbar from "./components/navbar";
import SkillSection from "./components/skills-section";
import WorkSection from "./components/work-section";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <SkillSection />
      <AboutSection />
      <WorkSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

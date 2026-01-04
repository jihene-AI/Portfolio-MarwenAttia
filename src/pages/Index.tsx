import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ActivitiesSection from "@/components/ActivitiesSection";
import NoujoomSection from "@/components/NoujoomSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ActivitiesSection />
      <NoujoomSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;

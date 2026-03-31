import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";

import ServicesSection from "@/components/ServicesSection";
import TechPartners from "@/components/TechPartners";
import ProjectsSection from "@/components/ProjectsSection";
import FlexSection from "@/components/FlexSection";
import VersaNodeSection from "@/components/VersaNodeSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      
      <ServicesSection />
      <TechPartners />
      <ProjectsSection />
      <FlexSection />
      <VersaNodeSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;

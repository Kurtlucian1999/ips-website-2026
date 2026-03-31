import { Gauge, Monitor, Globe, Briefcase } from "lucide-react";
import IndustryPageLayout from "@/components/IndustryPageLayout";
import heroImg from "@/assets/oil-energy-hero.jpg";

const OilEnergy = () => (
  <IndustryPageLayout
    title="Oil & Energy"
    subtitle="Comprehensive control systems for the oil and gas industry"
    heroImage={heroImg}
    introText="IPS offers comprehensive design, implementation, and integration services for a wide range of control systems in the oil and gas industry. Our seasoned project team boasts a wealth of experience in the oil and gas sector, demonstrating unparalleled expertise in the engineering, commissioning, and strategic management of a wide array of projects. Our comprehensive portfolio is marked by the successful deployment of complex initiatives across a diverse spectrum of platforms, including Floating Production Storage and Offloading units (FPSOs), offshore oil rigs, expansive onshore processing facilities, and critical transport stations."
    services={[
      {
        title: "Distributed Control Systems (DCS)",
        description: "We specialize in the design and implementation of DCS solutions that integrate all aspects of oil and gas operations, from upstream production to downstream processing. Our expertise covers a wide range of DCS platforms, ensuring seamless control and monitoring of your critical processes.",
        icon: <Gauge size={24} />,
      },
      {
        title: "SCADA Design and Integration",
        description: "We develop robust SCADA systems that can acquire data from various sources, including field devices, sensors, and other systems, and provide real-time visualization of process data through intuitive HMIs and dashboards.",
        icon: <Monitor size={24} />,
      },
      {
        title: "Onsite Commissioning & Support",
        description: "IPS has a globally distributed team of engineers strategically located for quick and efficient commissioning onsite. With locations in the USA, Europe and South Africa, our team of experienced engineers can be deployed quickly to solve onshore and offshore issues fast.",
        icon: <Globe size={24} />,
      },
      {
        title: "Broad Experience",
        description: "IPS has a decorated experience in the Oil & Energy sector. Our comprehensive portfolio is marked by the successful deployment of complex initiatives across a diverse spectrum of platforms, including FPSOs, offshore oil rigs, onshore processing facilities, and critical transport stations.",
        icon: <Briefcase size={24} />,
      },
    ]}
    closingText={[
      "We specialize in Greenfield & Brownfield projects, system upgrades, and seamless migrations of outdated software and control systems to state-of-the-art, integrated solutions—all without disrupting your operations.",
      "Our team brings multi-vendor expertise across diverse energy sector verticals, ensuring compatibility and efficiency across various systems and applications.",
      "Contact us to explore tailored solutions for your specific needs.",
    ]}
  />
);

export default OilEnergy;

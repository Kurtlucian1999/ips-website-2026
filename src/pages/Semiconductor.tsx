import { Cpu, Settings, Zap, Code } from "lucide-react";
import IndustryPageLayout from "@/components/IndustryPageLayout";
import heroImg from "@/assets/semiconductor-hero.jpg";

const Semiconductor = () => (
  <IndustryPageLayout
    title="Semiconductor"
    subtitle="Expert-led solutions for semiconductor innovation"
    heroImage={heroImg}
    introText="We are at the forefront of semiconductor innovation, offering expert-led solutions in this rapidly evolving industry. Our team excels in providing targeted support across various stages of semiconductor development and production. From design to deployment, our knowledge runs deep, ensuring your projects are powered by cutting-edge insights and technical prowess for market-leading performance."
    services={[
      {
        title: "Automation & Control Systems",
        description: "IPS delivers precision automation solutions for semiconductor manufacturing, ensuring optimal wafer handling and fabrication processes. Our expertise extends to advanced control systems for etching, deposition, and lithography, as well as thermal and chemical process management. We provide specialized monitoring for cleanroom environments and gas flow control, along with efficient vacuum and pressure management systems.",
        icon: <Cpu size={24} />,
      },
      {
        title: "Process Optimization & Control",
        description: "IPS specializes in process optimization and control, focusing on yield enhancement through precise process control strategies. We implement advanced purity and contamination control measures in chemical processing. Our expertise in energy and utility usage optimization ensures sustainable and cost-effective operations.",
        icon: <Settings size={24} />,
      },
      {
        title: "Electrical Systems Design & Optimization",
        description: "IPS provides electrical systems design and optimization tailored for semiconductor manufacturing. Our team delivers robust electrical designs for complex manufacturing equipment and optimized power distribution systems to support cleanrooms and testing facilities, ensuring reliable performance and energy efficiency.",
        icon: <Zap size={24} />,
      },
      {
        title: "IT Integration & Custom Software",
        description: "We have dedicated teams specializing in IT integration and custom software solutions for semiconductor manufacturing, ensuring seamless process integration through tailored IT frameworks. We develop bespoke software solutions designed specifically for semiconductor processes, backed by comprehensive testing and validation. Our virtual commissioning capabilities enable pre-launch simulation and analysis.",
        icon: <Code size={24} />,
      },
    ]}
    closingText={[
      "From design to deployment, our knowledge runs deep, ensuring your projects are powered by cutting-edge insights and technical prowess for market-leading performance.",
      "Contact us to explore tailored solutions for your specific semiconductor needs.",
    ]}
  />
);

export default Semiconductor;

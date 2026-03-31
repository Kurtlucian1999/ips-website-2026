import { Cog, Zap, Monitor, Settings, Globe } from "lucide-react";
import IndustryPageLayout from "@/components/IndustryPageLayout";
import heroImg from "@/assets/mining-hero.jpg";

const MiningMinerals = () => (
  <IndustryPageLayout
    title="Mining & Metals"
    subtitle="Automation and control systems for the mining industry"
    heroImage={heroImg}
    introText="Infinite Process Solutions (IPS) is a leading provider of automation and control systems for the mining industry. We have a proven track record of delivering innovative solutions that help our clients improve operational efficiency, safety, and productivity."
    services={[
      {
        title: "Automation & Control Systems Design",
        description: "Our team delivers cutting-edge automation solutions tailored for the mining industry. We specialize in advanced conveyor, material handling, and ore processing automation. Our expertise extends to refined milling, flotation, and thickening control systems, comprehensive furnace and drying system automation, high-precision temperature and emission monitoring, and robust compressor surge control solutions.",
        icon: <Cog size={24} />,
      },
      {
        title: "Electrical Systems Design & Optimization",
        description: "We provide electrical systems design and optimization to enhance efficiency and reliability in mining operations. Our expertise includes state-of-the-art furnace control and power distribution systems, ensuring precise energy management and process stability. We also specialize in innovative substation and switchgear configurations.",
        icon: <Zap size={24} />,
      },
      {
        title: "Remote SCADA Systems",
        description: "IPS specializes in remote SCADA systems, providing customized solutions for real-time monitoring and control of mining operations. Our secure, scalable distributed control systems ensure seamless integration, enhanced visibility, and reliable performance across remote and rugged environments.",
        icon: <Monitor size={24} />,
      },
      {
        title: "Process Optimization & Control",
        description: "IPS specializes in process optimization and control, enhancing efficiency in tailings and reagent management while implementing advanced water treatment and power control solutions. Our expertise ensures precise regulation of slip and ventilation systems, optimizing safety, sustainability, and overall operational performance.",
        icon: <Settings size={24} />,
      },
      {
        title: "Onsite Commissioning & Support",
        description: "IPS has a globally distributed team of engineers strategically located for quick and efficient commissioning onsite. With locations in the USA, Europe and South Africa, our team of experienced engineers can be deployed quickly to solve onsite mining issues fast.",
        icon: <Globe size={24} />,
      },
    ]}
    closingText={[
      "Our team of systems engineers has extensive experience working with concentrators, refineries, and smelters in the production of platinum, gold, manganese ore, and coal.",
      "We have a proven track record of successful projects and can support your operations with full plant automation, plant upgrades, and optimization services.",
      "Contact us to explore tailored solutions for your specific needs.",
    ]}
  />
);

export default MiningMinerals;

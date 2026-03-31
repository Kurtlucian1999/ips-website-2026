import { motion } from "framer-motion";
import { ArrowLeft, Cpu, Settings, Monitor, Database, Bot, Zap, Server, BarChart3, Brain, HardDrive, Link2, TrendingUp, Box, FlaskConical, CheckCircle, Play } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/what-we-do-hero.jpg";
import controlsImg from "@/assets/controls-software.jpg";
import scadaImg from "@/assets/scada-hmi.jpg";
import dataImg from "@/assets/data-intelligence.jpg";
import vcImg from "@/assets/vc-simulation.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const controlsServices = [
  {
    icon: <Cpu size={24} />,
    title: "Siemens Engineering Mastery",
    description: "Specialized in Siemens PCS7, PCS Neo, TIA Portal, Step 7, WinCC Engineering, and SINAMICS drive systems for comprehensive automation solutions.",
  },
  {
    icon: <Settings size={24} />,
    title: "Rockwell Automation Specialists",
    description: "Expertise in Rockwell Studio 5000, RSLogix 5000 Engineering, PlantPAx, PowerFlex, ArmorStart drives, and Factory Talk Development for robust control environments.",
  },
  {
    icon: <Monitor size={24} />,
    title: "Other Systems",
    description: "Proficient in Mitsubishi iQ Works, Beckhoff TwinCAT, Bosch Indraworks, and Codesys Development.",
  },
  {
    icon: <Bot size={24} />,
    title: "Advanced Robotics Engineering",
    description: "Offering Yaskawa, Kuka & Fanuc Robot Engineering and Simulation for sophisticated automation and precision in manufacturing processes.",
  },
  {
    icon: <Database size={24} />,
    title: "Custom Control System Libraries",
    description: "Developing Custom Library Solutions for enhanced control systems, including IoT MQTT / AQMP, machine updates, and machine learning algorithms for predictive maintenance.",
  },
  {
    icon: <Zap size={24} />,
    title: "Energy and Process Optimization",
    description: "Focused on Machine Energy Monitoring and Motion Control Development to enhance power efficiency and process optimization.",
  },
];

const scadaServices = [
  {
    icon: <Monitor size={24} />,
    title: "SCADA & HMI",
    description: "Providing comprehensive SCADA and HMI solutions including WinCC OA, Ignition, Siemens, and Rockwell platforms. Our services encompass the development of advanced control systems, remote monitoring solutions, and user-friendly HMI interfaces for real-time monitoring, control, and data acquisition.",
  },
  {
    icon: <Server size={24} />,
    title: "IT Infrastructure and Advanced Technologies",
    description: "Scalable and resilient application deployment through containerized microservices, secure network design, CI/CD lifecycle management, full-stack development, and local/remote data acquisition services.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "MES/MIS Software Engineering",
    description: "Specializing in MES and MIS software engineering using platforms like AVEVA and Wonderware. We focus on enhancing operational efficiency, real-time data management, and integrating industrial processes to drive productivity.",
  },
];

const dataServices = [
  {
    icon: <HardDrive size={24} />,
    title: "Data Engineering & Management",
    description: "Building data pipelines to organize, store, and manage data efficiently, laying a solid foundation for insightful analytics.",
  },
  {
    icon: <BarChart3 size={24} />,
    title: "Analytics & Business Intelligence",
    description: "Utilizing analytics and BI tools to provide meaningful insights that can influence strategic business decisions.",
  },
  {
    icon: <Brain size={24} />,
    title: "Machine Learning & AI Development",
    description: "Applying machine learning techniques and AI concepts to develop innovative solutions and enhance business processes.",
  },
  {
    icon: <Database size={24} />,
    title: "Big Data Processing",
    description: "Working with big data technologies to process extensive datasets, aiming to extract actionable insights.",
  },
  {
    icon: <Link2 size={24} />,
    title: "Data Integration",
    description: "Connecting and consolidating data from various sources to provide a comprehensive data perspective.",
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Predictive Analytics",
    description: "Employing statistical models and forecasting techniques to predict future trends and behaviors.",
  },
];

const vcServices = [
  {
    icon: <Box size={24} />,
    title: "Siemens SIMIT Simulation Software",
    description: "Utilize Siemens SIMIT simulation software to create virtual models of automation systems for testing and validation purposes, ensuring system integrity before live deployment.",
  },
  {
    icon: <FlaskConical size={24} />,
    title: "Siemens Digital Twin Development",
    description: "Develop digital twins with Siemens technology, providing a virtual representation of physical systems for performance analysis and optimization.",
  },
  {
    icon: <CheckCircle size={24} />,
    title: "Test & Quality Assurance Engineering",
    description: "Our ISTQB certified professionals offer comprehensive test and quality assurance engineering services, from low-level unit testing to high-level system validations.",
  },
  {
    icon: <Play size={24} />,
    title: "Virtual Commissioning",
    description: "Utilize WinMOD, SIMLINE, and SIMIT Siemens for efficient virtual commissioning. These tools simulate and test control strategies, cutting down time and costs linked to physical commissioning.",
  },
];

interface ServiceSectionProps {
  id: string;
  label: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  services: { icon: React.ReactNode; title: string; description: string }[];
  imageAlt: string;
  reverse?: boolean;
}

const ServiceSection = ({ id, label, title, titleHighlight, description, image, services, imageAlt, reverse }: ServiceSectionProps) => (
  <section id={id} className="py-16 md:py-24 relative">
    <div className="absolute inset-0 bg-gradient-glow opacity-20" />
    <div className="container mx-auto px-6 relative">
      <div className={`grid md:grid-cols-2 gap-12 items-center mb-16 ${reverse ? "md:[&>*:first-child]:order-2" : ""}`}>
        <motion.div {...fadeUp}>
          <span className="text-primary text-sm uppercase tracking-widest font-medium">{label}</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-3 mb-6 text-foreground">
            {title} <span className="text-gradient">{titleHighlight}</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">{description}</p>
        </motion.div>
        <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
          <img
            src={image}
            alt={imageAlt}
            className="rounded-2xl w-full h-64 md:h-80 object-cover shadow-card"
            loading="lazy"
            width={1280}
            height={720}
          />
        </motion.div>
      </div>

      <div className={`grid md:grid-cols-2 ${services.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-6`}>
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-glow"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors text-primary">
              {service.icon}
            </div>
            <h3 className="font-display font-semibold text-lg mb-3 text-foreground">{service.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const WhatWeDo = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <img src={heroImg} alt="IPS Services" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        </div>
        <div className="relative container mx-auto px-6 pb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-6xl font-bold text-foreground mb-3"
          >
            IPS Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl"
          >
            Automation engineering specialists committed to excellence and long-term partnerships
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <motion.div {...fadeUp} className="max-w-4xl">
            <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mb-6">
              At IPS, we are more than just a <strong className="text-foreground">System Integrator</strong>—we are <strong className="text-foreground">automation engineering specialists</strong> committed to <strong className="text-foreground">excellence and long-term partnerships</strong>. With deep experience across <strong className="text-foreground">multiple industries</strong>, we continuously push the boundaries of what's possible in <strong className="text-foreground">automation and controls</strong>.
            </p>
            <p className="text-foreground/80 text-lg md:text-xl leading-relaxed mb-8">
              Our team thrives on <strong className="text-foreground">scalability and innovation</strong>, with every engineer trained in-house by <strong className="text-foreground">seasoned industry experts</strong>. Over the past decade, we have embraced <strong className="text-foreground">high-tech engineering challenges</strong> beyond traditional scopes, proving that no obstacle is too great when expertise meets determination.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Explore our core capabilities below, or reach out for tailored insights on how we can support your industry and technology needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Controls Software Engineering */}
      <ServiceSection
        id="controls"
        label="Core Capability"
        title="Controls Software"
        titleHighlight="Engineering"
        description="We offer exceptional solutions that integrate cutting-edge technologies, communication protocols, and safety systems. Our services span from framework development to custom software solutions that can operate on any hardware platform. Our forward-thinking approach ensures that our solutions are future-proof."
        image={controlsImg}
        imageAlt="Controls software engineering"
        services={controlsServices}
      />

      {/* IT, SCADA, HMI and MES */}
      <ServiceSection
        id="scada"
        label="Digital Transformation"
        title="IT, SCADA, HMI"
        titleHighlight="and MES"
        description="As the world continues to evolve rapidly, communication channels are expanding and becoming more interconnected. It is imperative that advancements are incorporated into your solutions. We provide future-proof solutions that are securely connected to the cloud, ensuring that your cybersecurity needs are met."
        image={scadaImg}
        imageAlt="SCADA HMI systems"
        services={scadaServices}
        reverse
      />

      {/* Data Intelligence */}
      <ServiceSection
        id="data"
        label="Data-Driven"
        title="Data"
        titleHighlight="Intelligence"
        description="We deliver end-to-end data services, encompassing everything from data engineering and analytics to advanced machine learning and data science. Our expert team is committed to crafting solutions that align with your unique objectives."
        image={dataImg}
        imageAlt="Data intelligence analytics"
        services={dataServices}
      />

      {/* VC Simulation & Test */}
      <ServiceSection
        id="simulation"
        label="Innovation"
        title="VC Simulation"
        titleHighlight="& Test"
        description="Our team can help you significantly reduce engineering, commissioning mishaps, and design flaws by providing cutting-edge simulation technologies and custom application development services. Virtual Commissioning allows for detailed simulation and testing in a virtual environment before physical implementation."
        image={vcImg}
        imageAlt="Virtual commissioning simulation"
        services={vcServices}
        reverse
      />

      {/* CTA */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-6">
          <motion.div
            {...fadeUp}
            className="glass rounded-2xl p-8 md:p-12 border-primary/20 text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to <span className="text-gradient">Get Started</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
              Contact us today for tailored insights on how our automation expertise can support your industry and technology needs.
            </p>
            <Link
              to="/#contact"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-display font-semibold hover:shadow-glow transition-shadow"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WhatWeDo;

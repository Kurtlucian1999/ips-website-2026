import { motion } from "framer-motion";
import { Cog, Layers, Headphones, Users } from "lucide-react";

const services = [
  {
    icon: Cog,
    title: "Machine Building",
    description: "Design and construction of custom machines tailored to meet your unique operational needs.",
  },
  {
    icon: Layers,
    title: "System Integration",
    description: "Seamless integration of hardware and software components to create efficient, unified systems.",
  },
  {
    icon: Headphones,
    title: "Support & Consulting",
    description: "Post-project ongoing support and consulting to optimize your processes and ensure long-term success.",
  },
  {
    icon: Users,
    title: "Contract Staffing",
    description: "Access multiple IC automation engineers experienced in multiple technologies and industries.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-glow opacity-30" />
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6 text-foreground">
            Your Global <span className="text-gradient">Automation</span> Partner
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Innovative turnkey electrical, software, and mechanical engineering solutions utilizing leading PLC and SCADA/HMI technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-glow"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-3 text-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

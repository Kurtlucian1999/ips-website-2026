import { motion } from "framer-motion";
import { Cpu, Cloud, ArrowRight } from "lucide-react";

const VersaNodeSection = () => {
  return (
    <section id="versanode" className="py-24 md:py-32 bg-muted/20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Products</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 text-foreground">
            IPS brings you <span className="text-gradient">VersaNode</span>™
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* VersaNode */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-10 rounded-2xl bg-gradient-card border border-border"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Cpu className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-4 text-foreground">VersaNode™</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Configurable for a versatile range of applications thanks to its flexible service package deployment and Raspberry Pi 5 Compute hosting.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Programmable using any language—CODESYS, Python, C++, or C#—with advanced backplane bus supporting unlimited software-addressed submodules.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Data Acquisition", "OPC UA", "MQTT", "Edge Gateway", "PLC", "VPN"].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {tag}
                </span>
              ))}
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-primary font-display font-semibold text-sm group">
              Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          {/* VersaCloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 md:p-10 rounded-2xl bg-gradient-card border border-border"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
              <Cloud className="w-7 h-7 text-primary" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-4 text-foreground">VersaNode™ Cloud</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              VersaCloud complements the VersaNode hardware with optional cloud-based solutions.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Asset Management", "Predictive Maintenance", "Historian", "Analytics"].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                  {tag}
                </span>
              ))}
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-primary font-display font-semibold text-sm group">
              Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VersaNodeSection;

import { motion } from "framer-motion";
import { Shield, Zap, Network, ArrowRight } from "lucide-react";

const benefits = [
  { icon: Shield, title: "Reduced Risk", description: "Avoid long-term commitments and costs of permanent hires. Engage specialized expertise only when you need it." },
  { icon: Zap, title: "Flexible", description: "Contract directly through IPS Americas for access to multiple IC engineers and high-profile engineering projects." },
  { icon: Network, title: "Access", description: "Our network includes pre-vetted engineers with expertise in preferred industries and technologies." },
];

const FlexSection = () => {
  return (
    <section id="flex" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-glow opacity-20" />
      <div className="container mx-auto px-6 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent text-sm uppercase tracking-widest font-medium">New</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 mb-6 text-foreground">
              The IPS <span className="text-gradient-accent">Flex</span> Network
            </h2>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
              Flexible Engineering Staffing Solutions
            </p>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Connecting top engineering talent with industry-leading projects.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-accent text-accent-foreground font-display font-semibold hover:shadow-elevated transition-all group"
            >
              Learn More
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>

          <div className="space-y-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 p-6 rounded-2xl bg-gradient-card border border-border hover:border-accent/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <b.icon className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1 text-foreground">{b.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{b.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FlexSection;

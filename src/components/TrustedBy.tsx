import { motion } from "framer-motion";

const logos = [
  { name: "Anglo American", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/698b1e95-676c-466f-abab-30e743b12de5/Anglo_American_plc-Logo.wine.png?format=300w" },
  { name: "Bayou", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/88477872-78e8-4914-826a-083617a12571/bayou-logo2.png?format=300w" },
];

const TrustedBy = () => {
  return (
    <section className="py-16 border-y border-border">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-muted-foreground uppercase tracking-widest font-medium mb-10"
      >
        Trusted by industry leaders
      </motion.p>
      <div className="flex items-center justify-center gap-16">
        {logos.map((logo, i) => (
          <div key={i} className="flex items-center justify-center w-36 h-16 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
            <img src={logo.url} alt={logo.name} className="max-h-12 max-w-full object-contain brightness-200 contrast-50" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustedBy;

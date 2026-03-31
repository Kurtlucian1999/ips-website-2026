import { motion } from "framer-motion";

const techLogos = [
  { name: "Rockwell", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/e6786269-aae5-4539-8be2-253dc5a9c57b/Rockwell_Automation_logo_%282019%29.svg.png?format=300w" },
  { name: "Ignition", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/4d8a148f-98f2-4c6b-9114-7298bcf1f505/Ignition+Badge.png?format=300w" },
  { name: "Siemens", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/1561745a-72c0-4433-a6c9-a688c8bd5e07/Siemens-Logo.png?format=300w" },
  { name: "Schneider", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/153cd715-7efd-4a4d-86e5-65b44decc4bb/Schneider-Electric-logo-jpg-.png?format=300w" },
  { name: "PCS7", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/8dc64951-f602-43fa-b09f-bbca93fcd94b/PCS7-Simatic-logo_.png?format=300w" },
  { name: "PlantPAx", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/b16373a4-978f-44d1-97d9-b27b0264f6ae/PlanPAx-sistema-de-control-distribuiddo-rockwell-logo-3.png?format=300w" },
  { name: "TIA Portal Siemens", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/c41f2f34-9b10-410b-b6fb-071cd47558c7/Screenshot+2025-02-18+at+15.19.39.png?format=300w" },
  { name: "Aveva", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/834764cb-45dc-44d9-8576-d8bf75743ac7/Aveva_logo.svg.png?format=300w" },
  { name: "RSLogix 500", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/aae18a56-a1d5-42a4-a49e-25ea4fe33b42/RSLogix-LogoResize-550x400-v3.png?format=300w" },
  { name: "Studio 5000", url: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/f218590b-a734-44b3-a9af-640944dc0f4e/studio5000.png?format=300w" },
];

const TechPartners = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Technology Expertise</span>
          <h3 className="text-2xl md:text-3xl font-display font-bold mt-3 text-foreground">
            Automation Engineering Specialists
          </h3>
        </motion.div>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-8 items-center">
          {techLogos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-center p-4 rounded-xl hover:bg-card transition-colors"
            >
              <img
                src={logo.url}
                alt={logo.name}
                className="max-h-14 max-w-full object-contain brightness-200 contrast-50 opacity-60 hover:opacity-100 hover:brightness-100 hover:contrast-100 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechPartners;

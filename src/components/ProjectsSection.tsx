import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Anglo American Platinum",
    description: "Allen Bradley RSLogix to Siemens PCS 7 Control System migration.",
    location: "Mogalakwena South Mine",
    image: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/1738358177842-W6YKLN150JHHBLM4LPMQ/unsplash-image-ly2T4vul_SE.jpg?format=1500w",
  },
  {
    title: "Siemens Energy",
    description: "Control Systems Upgrades, Commissioning and DCS Communications / Control Systems rectification.",
    location: "Various Oil & Energy sites",
    image: "https://images.squarespace-cdn.com/content/v1/679d17cf05196f7edb917023/1738358389621-1JT245VEIZE7OSUTG301/unsplash-image-XLFu0PM5Qsg.jpg?format=1500w",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary text-sm uppercase tracking-widest font-medium">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mt-4 text-foreground">
            Work We Are <span className="text-gradient">Proud</span> Of
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-glow"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-foreground mb-2">{project.title}</h3>
                    <p className="text-muted-foreground text-sm mb-1">{project.description}</p>
                    <p className="text-primary text-xs font-medium italic">{project.location}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

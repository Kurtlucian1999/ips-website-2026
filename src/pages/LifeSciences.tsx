import { motion } from "framer-motion";
import { ArrowLeft, FlaskConical, ShieldCheck, Monitor, Cog, ClipboardCheck, Factory, FileCheck, BarChart3, AlertTriangle, Users, HelpCircle, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroImg from "@/assets/life-sciences-hero.jpg";
import pharmaImg from "@/assets/life-sciences-pharma.jpg";
import automationImg from "@/assets/life-sciences-automation.jpg";
import dataImg from "@/assets/life-sciences-data.jpg";
import validationImg from "@/assets/life-sciences-validation.jpg";
import biotechImg from "@/assets/life-sciences-biotech.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};

const sectors = [
  { title: "Pharmaceutical Manufacturing", desc: "Sterile manufacturing, fill-finish operations, solid dose production, and packaging systems." },
  { title: "Biotechnology & Biologics Production", desc: "Bioprocessing systems, biologics manufacturing environments, and advanced therapeutic production." },
  { title: "Medical Device Manufacturing", desc: "Automation and manufacturing systems supporting regulated device production and assembly environments." },
  { title: "Contract Development & Manufacturing Organizations (CDMOs)", desc: "Facilities supporting outsourced pharmaceutical and biotechnology manufacturing operations." },
];

const challenges = [
  "Aging PLC, HMI, and SCADA infrastructure",
  "Documentation backlogs resulting from previous system changes",
  "Data integrity exposure within legacy systems",
  "Audit findings related to automation validation gaps",
  "Limited internal validation bandwidth",
  "Organizational hesitation to modernize due to compliance risk",
];

const validationServices = [
  "Validation Plans and Validation Master Plans",
  "User Requirements Specifications (URS)",
  "Functional and Design Specifications (FS / DS)",
  "Configuration Specifications (CS)",
  "Risk Assessments (GAMP-based)",
  "Requirements Traceability Matrices (RTM)",
  "IQ / OQ / PQ protocol development and execution",
  "Validation Summary Reports (VSR)",
  "Change control documentation",
  "Validation gap assessments",
  "Audit remediation programs",
];

const modernizationSystems = [
  "PLC control systems",
  "HMI operator interfaces",
  "SCADA platforms",
  "Batch control systems",
  "Packaging line automation",
];

const modernizationIncludes = [
  "Integrated validation planning",
  "Documentation development alongside implementation",
  "Phased migration strategies to minimize production disruption",
];

const dataCapabilities = [
  "Automated batch reporting systems",
  "Historian data consolidation",
  "Audit-ready traceability dashboards",
  "OEE dashboards for regulated production",
  "Compliance monitoring tools",
];

const auditRemediation = [
  "Documentation backlog recovery",
  "System validation reviews",
  "Data integrity remediation support",
  "Short-duration remediation sprints",
];

const executionFramework = [
  "System assessment and risk analysis",
  "Parallel validation documentation development",
  "Controlled implementation planning",
  "Validation-first system deployment",
  "Structured commissioning and qualification",
  "Post-implementation stabilization",
];

const typicalEngagements = [
  "Legacy PLC replacement planning",
  "SCADA modernization roadmaps",
  "Validation remediation following system changes",
  "Packaging line automation upgrades",
  "Batch reporting and production visibility improvements",
  "Compliance documentation backlog recovery",
  "OEE implementation within regulated manufacturing environments",
];

const differentiators = [
  "Compliance-first engineering mindset",
  "Validation integrated directly into modernization programs",
  "Production disruption minimized through structured migration strategies",
  "Strong documentation discipline aligned with GMP expectations",
  "Multinational engineering coordination model",
  "Executive-level oversight of project delivery",
];

const engagementModels = [
  "Fixed-scope validation packages",
  "Automation modernization assessments",
  "Audit remediation programs",
  "Retainer-based compliance support",
];

const faqs = [
  {
    q: "Do you support GMP-regulated environments?",
    a: "Yes. IPS engagements are structured specifically for regulated life sciences manufacturing and align with GMP and audit readiness requirements.",
  },
  {
    q: "Can automation modernization be performed without extended shutdowns?",
    a: "Yes. Our phased migration strategies are designed to minimize production disruption while maintaining validation compliance.",
  },
];

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
      >
        <span className="font-display font-semibold text-foreground">{q}</span>
        <ChevronDown size={20} className={`text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-muted-foreground leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
};

const BulletList = ({ items, accent = false }: { items: string[]; accent?: boolean }) => (
  <ul className="space-y-2">
    {items.map((item, i) => (
      <li key={i} className="flex items-start gap-3">
        <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${accent ? "bg-primary" : "bg-muted-foreground/50"}`} />
        <span className="text-muted-foreground leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <motion.h2 {...fadeUp} className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
    {children}
  </motion.h2>
);

const LifeSciences = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-end">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Life Sciences" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        </div>
        <div className="relative container mx-auto px-6 pb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 text-sm">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl md:text-6xl font-bold text-foreground mb-3"
          >
            Life Sciences
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl"
          >
            Compliance-Safe Automation Modernization for Regulated Life Sciences Facilities
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.p {...fadeUp} className="text-foreground/80 text-lg md:text-xl leading-relaxed mb-6">
            Modernizing automation within life sciences manufacturing requires more than technical capability — it requires deep understanding of regulated production environments.
          </motion.p>
          <motion.p {...fadeUp} className="text-foreground/80 text-lg leading-relaxed mb-6">
            IPS supports life sciences manufacturers with automation modernization, validation documentation, and manufacturing data intelligence solutions that improve operational performance while maintaining full compliance with regulatory expectations.
          </motion.p>
          <motion.p {...fadeUp} className="text-muted-foreground text-lg leading-relaxed mb-10">
            Our work is structured around GMP alignment, data integrity principles, and audit-ready execution.
          </motion.p>
          <motion.div {...fadeUp} className="rounded-2xl overflow-hidden">
            <img src={pharmaImg} alt="Pharmaceutical manufacturing clean room" loading="lazy" width={1280} height={720} className="w-full h-64 md:h-80 object-cover rounded-2xl" />
          </motion.div>
        </div>
      </section>

      {/* Sectors We Support */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading>Life Sciences Manufacturing Environments We Support</SectionHeading>
          <motion.p {...fadeUp} className="text-muted-foreground mb-8 max-w-3xl">
            IPS works across regulated life sciences manufacturing sectors, including:
          </motion.p>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="grid gap-6">
              {sectors.slice(0, 2).map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-7 hover:border-primary/30 transition-all duration-500"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
                </motion.div>
              ))}
            </div>
            <motion.div {...fadeUp} className="rounded-2xl overflow-hidden">
              <img src={biotechImg} alt="Biotechnology laboratory" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {sectors.slice(2).map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-7 hover:border-primary/30 transition-all duration-500"
              >
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <motion.div {...fadeUp} className="glass rounded-xl p-6 border-primary/20">
            <p className="text-foreground/80 font-medium mb-3">While these sectors differ operationally, they share common requirements:</p>
            <BulletList accent items={[
              "Strict regulatory oversight",
              "GMP-compliant production environments",
              "Extensive validation documentation requirements",
              "High expectations for data integrity and traceability",
              "Increasing pressure to modernize legacy automation systems",
            ]} />
            <p className="text-primary font-display font-semibold mt-4 text-sm">
              IPS specializes in executing modernization programs within these regulated manufacturing environments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Challenges */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading>The Reality Inside Life Sciences Manufacturing Facilities</SectionHeading>
              <motion.p {...fadeUp} className="text-muted-foreground mb-6">
                Manufacturers across the life sciences sector face increasing operational and regulatory pressure. Common challenges include:
              </motion.p>
              <motion.div {...fadeUp} className="glass rounded-xl p-6 mb-6">
                <BulletList accent items={challenges} />
              </motion.div>
              <motion.div {...fadeUp} className="flex flex-col gap-2">
                <p className="text-foreground font-semibold">Automation upgrades cannot compromise compliance.</p>
                <p className="text-foreground font-semibold">System changes must be structured, validated, and production safe.</p>
              </motion.div>
            </div>
            <motion.div {...fadeUp} className="rounded-2xl overflow-hidden">
              <img src={automationImg} alt="SCADA control room automation" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.h2 {...fadeUp} className="font-display text-3xl md:text-4xl font-bold text-foreground mb-12">
            Our Core Capabilities
          </motion.h2>

          {/* Validation */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <motion.div {...fadeUp}>
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 text-primary-foreground">
                <FileCheck size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Validation Documentation & Remediation</h3>
              <p className="text-muted-foreground mb-4">IPS delivers structured validation support aligned with regulated manufacturing environments. Our services include:</p>
              <BulletList accent items={validationServices} />
              <p className="text-primary font-display font-semibold mt-4 text-sm">Our objective is to close validation gaps efficiently while strengthening long-term compliance posture.</p>
            </motion.div>
            <motion.div {...fadeUp} className="rounded-2xl overflow-hidden">
              <img src={validationImg} alt="Validation and compliance inspection" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
          </div>

          {/* Modernization */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <motion.div {...fadeUp} className="order-2 md:order-1 rounded-2xl overflow-hidden">
              <img src={automationImg} alt="Automation modernization systems" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
            <motion.div {...fadeUp} className="order-1 md:order-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 text-primary-foreground">
                <Cog size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Automation Modernization (Compliance Embedded)</h3>
              <p className="text-muted-foreground mb-4">IPS supports modernization of critical manufacturing automation systems including:</p>
              <BulletList accent items={modernizationSystems} />
              <p className="text-muted-foreground mt-4 mb-4">Every modernization program includes:</p>
              <BulletList accent items={modernizationIncludes} />
              <p className="text-primary font-display font-semibold mt-4 text-sm">Our approach enables controlled modernization without operational instability.</p>
            </motion.div>
          </div>

          {/* Data Intelligence & Audit */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div {...fadeUp}>
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 text-primary-foreground">
                <BarChart3 size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Manufacturing Data Intelligence & Batch Reporting</h3>
              <p className="text-muted-foreground mb-4">Data collection alone does not create compliance or operational clarity. IPS implements systems that transform manufacturing data into structured, audit-ready operational insight. Capabilities include:</p>
              <BulletList accent items={dataCapabilities} />
              <p className="text-primary font-display font-semibold mt-4 text-sm">These solutions provide clear operational visibility aligned with GMP expectations.</p>
            </motion.div>
            <motion.div {...fadeUp} className="rounded-2xl overflow-hidden">
              <img src={dataImg} alt="Manufacturing data intelligence dashboard" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp} className="order-2 md:order-1 rounded-2xl overflow-hidden">
              <img src={validationImg} alt="Audit readiness and compliance" loading="lazy" width={1280} height={720} className="w-full h-full object-cover rounded-2xl" />
            </motion.div>
            <motion.div {...fadeUp} className="order-1 md:order-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-5 text-primary-foreground">
                <AlertTriangle size={24} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">Audit Readiness & Stabilization Programs</h3>
              <p className="text-muted-foreground mb-4">When regulatory inspections are approaching or recent findings require remediation, rapid corrective action may be required. IPS provides focused remediation programs including:</p>
              <BulletList accent items={auditRemediation} />
              <p className="text-primary font-display font-semibold mt-4 text-sm">Our focus is reducing compliance exposure before inspections occur.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Execution Framework */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading>How We Execute Without Production Disruption</SectionHeading>
          <motion.p {...fadeUp} className="text-muted-foreground mb-6 max-w-3xl">
            Automation modernization must not create operational instability. IPS follows a structured execution framework:
          </motion.p>
          <motion.div {...fadeUp} className="glass rounded-xl p-6 mb-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {executionFramework.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary font-display font-bold text-sm shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground text-sm leading-relaxed">{step}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.p {...fadeUp} className="text-foreground font-semibold">
            This approach ensures controlled system evolution rather than uncontrolled upgrades.
          </motion.p>
        </div>
      </section>

      {/* Typical Engagements */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading>Typical Client Engagements</SectionHeading>
          <motion.p {...fadeUp} className="text-muted-foreground mb-6">IPS commonly supports life sciences manufacturers with:</motion.p>
          <motion.div {...fadeUp} className="glass rounded-xl p-6">
            <BulletList accent items={typicalEngagements} />
          </motion.div>
        </div>
      </section>

      {/* Why IPS */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading>Why Life Sciences Manufacturers Work With IPS</SectionHeading>
          <motion.p {...fadeUp} className="text-muted-foreground mb-6">Key differentiators include:</motion.p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {differentiators.map((d, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-5 hover:border-primary/30 transition-all"
              >
                <p className="text-foreground/80 text-sm leading-relaxed">{d}</p>
              </motion.div>
            ))}
          </div>
          <motion.p {...fadeUp} className="text-primary font-display font-semibold text-sm">
            Our focus is risk reduction, operational stability, and long-term system sustainability.
          </motion.p>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6">
          <SectionHeading>Engagement Models</SectionHeading>
          <motion.p {...fadeUp} className="text-muted-foreground mb-6">IPS provides structured engagement options including:</motion.p>
          <motion.div {...fadeUp} className="glass rounded-xl p-6 mb-4">
            <BulletList accent items={engagementModels} />
          </motion.div>
          <motion.p {...fadeUp} className="text-foreground font-semibold text-sm">
            Each engagement is delivered with defined scope, structured milestones, and transparent deliverables.
          </motion.p>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-6 max-w-3xl">
          <SectionHeading>Frequently Asked Questions</SectionHeading>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} {...fadeUp}>
                <FAQItem q={faq.q} a={faq.a} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 md:pb-32">
        <div className="container mx-auto px-6">
          <motion.div {...fadeUp} className="glass rounded-2xl p-8 md:p-12 border-primary/20 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
              Ready to modernize your life sciences manufacturing?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Contact us to explore tailored automation and validation solutions for your regulated manufacturing environment.
            </p>
            <Link
              to="/#contact"
              className="inline-block px-8 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-display font-semibold hover:shadow-glow transition-shadow"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LifeSciences;

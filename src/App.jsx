import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Briefcase,
  ChartNoAxesCombined,
  CheckCircle2,
  CircleGauge,
  Cpu,
  Database,
  FileWarning,
  GitBranch,
  Gauge,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

const floatingBadges = [
  "7+ Years Experience",
  "Retail Data Expert",
  "EDI / POS Specialist",
  "Automation Driven"
];

const stripStats = [
  { label: "Years Experience", value: 7, suffix: "+" },
  { label: "Records Processed", value: 8, suffix: "M+" },
  { label: "Global Retail Workflows", value: 40, suffix: "+" },
  { label: "High-Stakes Resolutions", value: 120, suffix: "+" },
  { label: "KPI Reporting Systems", value: 60, suffix: "+" }
];

const skills = [
  { name: "Data Analysis", value: 95, icon: ChartNoAxesCombined, hint: "Transforms raw retail streams into decision-grade intelligence." },
  { name: "Problem Solving", value: 98, icon: Wrench, hint: "Finds root causes quickly in high-pressure scenarios." },
  { name: "Retail Analytics", value: 93, icon: Briefcase, hint: "Deep understanding of POS, inventory, and sales behavior." },
  { name: "EDI Data Systems", value: 97, icon: GitBranch, hint: "Strong command of 852 workflows, file health, and validations." },
  { name: "SQL", value: 90, icon: Database, hint: "Reliable extraction, validation, and transformation pipelines." },
  { name: "Excel Automation", value: 95, icon: Cpu, hint: "Power Query and advanced logic for scalable manual reduction." },
  { name: "Dashboarding", value: 88, icon: CircleGauge, hint: "Executive-friendly visuals with actionable performance signals." },
  { name: "Stakeholder Communication", value: 92, icon: MessageSquare, hint: "Explains technical complexity in business language." }
];

const capabilities = [
  {
    title: "Anomaly Detection",
    description: "Detect unusual sales, inventory, and return patterns before they become business blind spots.",
    icon: Radar
  },
  {
    title: "Data Pipeline Troubleshooting",
    description: "Investigate broken data flows, missing files, and system issues across EDI, ODS, ECS, and warehouse processes.",
    icon: Workflow
  },
  {
    title: "Automation and Efficiency",
    description: "Reduce manual effort using structured workflows, Excel automation, SQL logic, and scalable problem-solving.",
    icon: Bot
  },
  {
    title: "Business Insight Delivery",
    description: "Translate data into decisions stakeholders can understand and act on immediately.",
    icon: Gauge
  }
];

const projects = [
  {
    title: "Retail Sales Performance Dashboard",
    impact: "Built a dashboard system for tracking retail sales, inventory, and weekly performance trends.",
    tags: ["Tableau", "KPI", "Retail Trends"],
    problem: "Business teams lacked a single source of performance truth across locations.",
    approach: "Designed a unified KPI layer and interactive filters for fast diagnostics.",
    outcome: "Improved decision speed and reporting confidence during weekly reviews.",
    tools: "Tableau, SQL, Excel"
  },
  {
    title: "EDI Validation and Missing File Monitoring System",
    impact: "Designed a validation workflow to identify missing POS files and reduce data quality failures.",
    tags: ["EDI 852", "Data Quality", "Monitoring"],
    problem: "Missing or malformed files caused incomplete downstream reporting.",
    approach: "Implemented validation checks with alerting for file structure and arrival integrity.",
    outcome: "Reduced late issue discovery and protected executive reporting accuracy.",
    tools: "SQL, EDI workflows, ECS"
  },
  {
    title: "Inventory and Sales Anomaly Detection Framework",
    impact: "Created a structured anomaly analysis approach to surface unexpected shifts in business performance.",
    tags: ["Anomaly", "Diagnostics", "Insights"],
    problem: "Unexpected demand and inventory swings were discovered too late.",
    approach: "Built threshold and variance-based checks with guided root-cause logic.",
    outcome: "Teams acted earlier on risky patterns, reducing reporting blind spots.",
    tools: "SQL, Excel, Python"
  }
];

const timeline = [
  "Entered the retail data ecosystem",
  "Specialized in high-volume POS and EDI workflows",
  "Expanded into issue resolution and operational diagnostics",
  "Built stronger reporting, analytics, and automation capabilities",
  "Became a trusted problem solver for complex data scenarios"
];

const differentiators = [
  "I do not just analyze data. I solve business problems.",
  "I find what others miss.",
  "I make broken, messy, incomplete data usable.",
  "I turn reporting into decision intelligence.",
  "I combine technical depth with business clarity."
];

const trustNotes = [
  "Reliable, precise, and fast under pressure.",
  "Consistently delivers clarity on complex data issues.",
  "Strong analytical thinking with excellent stakeholder communication."
];

function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let raf;
    let start;

    const tick = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return count;
}

function CountPill({ value, suffix, label }) {
  const count = useCountUp(value);

  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 0 30px rgba(136,190,50,0.28)" }}
      className="glass-pill"
    >
      <div className="text-2xl font-bold text-white">{count}{suffix}</div>
      <div className="text-xs uppercase tracking-[0.18em] text-slate-300">{label}</div>
    </motion.div>
  );
}

function DashboardWidget({ title, status, children }) {
  return (
    <div className="widget">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-[0.18em] text-slate-300">{title}</p>
        <span className="status-dot">{status}</span>
      </div>
      {children}
    </div>
  );
}

function SkillCard({ skill, index }) {
  const Icon = skill.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="skill-card group"
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon size={17} className="text-primaryGreen" />
          <p className="font-semibold text-slate-100">{skill.name}</p>
        </div>
        <p className="text-sm font-semibold text-primaryGreen">{skill.value}%</p>
      </div>
      <div className="meter-bg">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: "easeOut", delay: 0.15 }}
          className="meter-fill"
        />
      </div>
      <p className="mt-3 text-sm text-slate-400 transition-colors group-hover:text-slate-200">{skill.hint}</p>
    </motion.div>
  );
}

function App() {
  const [activeProject, setActiveProject] = useState(null);

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        top: `${(i * 13) % 100}%`,
        left: `${(i * 19) % 100}%`,
        delay: `${(i * 0.35).toFixed(2)}s`
      })),
    []
  );

  return (
    <div className="relative min-h-screen overflow-x-clip bg-darkBase text-slate-100">
      <div className="grid-overlay" />
      <div className="scan-line" />
      {particles.map((p) => (
        <span key={p.id} className="particle" style={{ top: p.top, left: p.left, animationDelay: p.delay }} />
      ))}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#24242a]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-[min(1200px,92vw)] items-center justify-between py-4">
          <p className="font-['Orbitron'] text-sm tracking-[0.25em] text-slate-200">TAKI KHAN</p>
          <nav className="hidden gap-7 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <span className="hidden rounded-full border border-primaryGreen/45 bg-primaryGreen/15 px-3 py-1 text-xs text-[#deebb8] sm:block">
            Insight Engine Active
          </span>
        </div>
      </header>

      <section className="hero-immersive relative mx-auto flex min-h-[92vh] w-[min(1200px,92vw)] flex-col justify-center gap-10 py-16 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-slate-300">
            <Sparkles size={14} className="text-primaryGreen" /> Senior Data Intelligence Specialist
          </p>
          <h1 className="font-['Orbitron'] text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
            Turning Retail Data Into Revenue Intelligence
          </h1>
          <p className="mt-5 max-w-xl text-slate-300">
            Senior Data Analyst specializing in retail analytics, EDI systems, anomaly detection, and automation-driven problem solving.
          </p>
          <p className="mt-2 max-w-xl text-slate-400">
            I turn messy data, missing files, and operational noise into clear business decisions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="cta-btn cta-primary">View Projects <ArrowRight size={15} /></a>
            <a href="#contact" className="cta-btn cta-secondary">Contact Me</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative w-full lg:w-1/2"
        >
          <div className="dashboard-shell">
            <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
              <p className="font-['Orbitron'] text-xs tracking-[0.2em] text-slate-300">ANALYTICS COMMAND CENTER</p>
              <span className="rounded-full border border-primaryGreen/45 bg-primaryGreen/15 px-2 py-1 text-[10px] text-[#deebb8]">System Stable</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <DashboardWidget title="Sales Trend Graph" status="Live">
                <div className="chart-line" />
              </DashboardWidget>
              <DashboardWidget title="Anomaly Alerts" status="3 Alerts">
                <div className="space-y-1 text-xs text-slate-300">
                  <p className="flex items-center gap-2"><AlertTriangle size={13} className="text-primaryGreen" /> Region-4 return spike</p>
                  <p className="flex items-center gap-2"><FileWarning size={13} className="text-primaryGreen" /> Missing POS feed (852)</p>
                </div>
              </DashboardWidget>
              <DashboardWidget title="Data Quality Score" status="98.2%">
                <div className="h-2 rounded-full bg-white/10"><div className="h-2 w-[98%] rounded-full bg-gradient-to-r from-secondaryGreen to-primaryGreen" /></div>
              </DashboardWidget>
              <DashboardWidget title="Pipeline Health" status="Healthy">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <ShieldCheck size={14} className="text-primaryGreen" /> ODS / ECS / Warehouse monitoring enabled
                </div>
              </DashboardWidget>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Insight Engine Active", "Data Quality High", "Monitoring Enabled"].map((k) => (
                <div key={k} className="rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-center text-[10px] uppercase tracking-[0.16em] text-slate-300">
                  {k}
                </div>
              ))}
            </div>
          </div>

          {floatingBadges.map((badge, idx) => (
            <motion.span
              key={badge}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 + idx * 0.12 }}
              className={`floating-badge floating-${idx + 1}`}
            >
              {badge}
            </motion.span>
          ))}
        </motion.div>
      </section>

      <section className="brand-strip">
        <div className="mx-auto grid w-[min(1200px,92vw)] gap-3 py-6 md:grid-cols-5">
          {stripStats.map((stat) => (
            <CountPill key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto w-[min(1200px,92vw)] py-20">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title"
        >
          The Analyst Behind The System
        </motion.h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="panel p-7"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-primaryGreen">Personal Positioning</p>
            <h3 className="text-2xl font-bold text-white">Built for Complex Data. Trusted for Critical Decisions.</h3>
            <p className="mt-4 text-slate-300">
              Calm under pressure, precise in execution, and focused on business impact. I combine advanced analysis, technical diagnostics,
              and stakeholder clarity to turn high-volume retail data operations into reliable intelligence systems.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="panel p-7"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-primaryGreen">Capability Signature</p>
            <div className="flex flex-wrap gap-3">
              {["Retail Analytics", "Problem Solving", "Data Validation", "SQL", "Excel Automation", "Dashboarding", "EDI Systems", "Stakeholder Communication"].map((chip) => (
                <span key={chip} className="chip">{chip}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">Skill Intelligence Matrix</h2>
        <p className="section-sub">Operational Strength and Execution Confidence</p>
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {skills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">What I Actually Do</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                whileHover={{ y: -8 }}
                className="panel capability-card p-6"
              >
                <Icon size={22} className="text-primaryGreen" />
                <h3 className="mt-4 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-300">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">Case Studies As Products</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <motion.article key={project.title} whileHover={{ y: -8 }} className="panel p-6">
              <p className="mb-2 text-xs uppercase tracking-[0.18em] text-primaryGreen">Featured System</p>
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-slate-300">{project.impact}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => <span key={tag} className="tag">{tag}</span>)}
              </div>
              <button onClick={() => setActiveProject(project)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primaryGreen hover:text-[#a5cf62]">
                View Case Study <ArrowRight size={14} />
              </button>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">Leveling Up</h2>
        <div className="timeline mt-8">
          {timeline.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="timeline-item"
            >
              <span className="timeline-node"><CheckCircle2 size={14} /></span>
              <p>{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">Why Me</h2>
        <div className="mt-8 space-y-3">
          {differentiators.map((line, i) => (
            <motion.p
              key={line}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="differentiator"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </section>

      <section className="mx-auto w-[min(1200px,92vw)] py-20">
        <h2 className="section-title">Trust Signals</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {trustNotes.map((note) => (
            <motion.div key={note} whileHover={{ y: -6 }} className="panel p-6">
              <p className="text-slate-200">"{note}"</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto w-[min(1200px,92vw)] py-20">
        <div className="panel p-8">
          <h2 className="section-title">Let us Build Something Smart</h2>
          <p className="mt-2 text-slate-300">Open to remote global opportunities, consulting, and strategic analytics roles.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="input" placeholder="Your Name" />
            <input className="input" placeholder="Your Email" />
            <input className="input md:col-span-2" placeholder="Subject" />
            <textarea className="input min-h-[120px] md:col-span-2" placeholder="Tell me about your project" />
          </div>
          <div className="mt-6 grid gap-3 text-sm text-slate-300 sm:grid-cols-2 lg:grid-cols-4">
            <p className="inline-flex items-center gap-2">
              <Mail size={14} className="text-primaryGreen" />
              <a href="mailto:takiimamkhan@gmail.com" className="hover:text-white transition-colors">
                takiimamkhan@gmail.com
              </a>
            </p>
            <p className="inline-flex items-center gap-2"><Layers size={14} className="text-primaryGreen" /> LinkedIn: /in/taki-khan</p>
            <p className="inline-flex items-center gap-2"><MapPin size={14} className="text-primaryGreen" /> India</p>
            <p className="inline-flex items-center gap-2">
              <Cpu size={14} className="text-primaryGreen" />
              <a href="tel:+918910066932" className="hover:text-white transition-colors">
                +91 8910066932
              </a>
              <span className="text-slate-500">|</span>
              <a
                href="https://wa.me/918910066932"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp
              </a>
            </p>
          </div>
          <button className="cta-btn cta-primary mt-7">Start the Conversation <ArrowRight size={15} /></button>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs tracking-[0.18em] text-slate-400">
        Taki Khan | Data Intelligence Specialist
      </footer>

      {activeProject && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-[#24242a]/80 p-4 backdrop-blur-sm" onClick={() => setActiveProject(null)}>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="panel w-full max-w-2xl p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-2xl font-bold text-white">{activeProject.title}</h3>
            <div className="mt-4 space-y-2 text-slate-300">
              <p><strong className="text-white">Problem:</strong> {activeProject.problem}</p>
              <p><strong className="text-white">Approach:</strong> {activeProject.approach}</p>
              <p><strong className="text-white">Outcome:</strong> {activeProject.outcome}</p>
              <p><strong className="text-white">Tools:</strong> {activeProject.tools}</p>
            </div>
            <button onClick={() => setActiveProject(null)} className="cta-btn cta-secondary mt-6">Close</button>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default App;

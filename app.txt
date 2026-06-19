import { type ReactNode, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  ArrowUpRight,
  Mail,
  Linkedin,
  Github,
  FileText,
  Rocket,
  Wind,
  Cpu,
  BookOpen,
  ChevronDown,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { RotatingCuboid } from "./components/RotatingCuboid";

const heroVideo = "/draft_01.mp4";
const heroImage = "/image1.jpeg";

const navItems = [
  { label: "About",    href: "#about"    },
  { label: "Skills",   href: "#skills"   },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact",  href: "#contact"  },
];

const stats = [
  { value: "9.0+",  label: "CGPA"             },
  { value: "4",     label: "Research Projects" },
  { value: "3",     label: "Internships"       },
];

const skillGroups = [
  {
    icon: Wind,
    title: "Aerodynamics",
    summary: "Flow analysis, performance prediction, and validation.",
    items: [
      "CFD setup, mesh strategy, and solver validation",
      "Airfoil analysis, drag breakdown, and lift optimisation",
      "Wind tunnel correlation and boundary-layer studies",
      "Flight mechanics and aircraft performance estimation",
    ],
  },
  {
    icon: Cpu,
    title: "Simulation & Tools",
    summary: "Production-grade modelling and engineering workflows.",
    items: [
      "ANSYS Fluent, OpenFOAM, and geometry prep",
      "MATLAB for parametric sweeps and post-processing",
      "Python for automation, plots, and data reduction",
      "SolidWorks / CATIA for flow-facing design iterations",
    ],
  },
  {
    icon: BookOpen,
    title: "Programming",
    summary: "Clean, analytical, and automation-friendly code.",
    items: [
      "Python for scientific workflows and scripting",
      "MATLAB for numerical methods and modelling",
      "Data analysis, reporting, and reproducible notebooks",
      "Technical communication with concise engineering narratives",
    ],
  },
];

const projects = [
  {
    title: "Python-based Visualization Tool for Equation of State Models",
    description:
      "Developed a modular Python application that integrates multiple Equation of State (EOS) formulations with a material database and a unified GUI for validating analytical and experimental data.",
    tools: ["Python", "matplotlib", "PyQt", "SQLite"],
    outcome: "Unified visualization and EOS engine reduced validation time by consolidating analytical and experimental workflows and enabling easy addition of new EOS formulations.",
    color: "cyan",
  },
  {
    title: "Decay Characteristics of Sonic Jets with Modified Chevrons",
    description:
      "Experimental and numerical study of jet decay and acoustics for multiple nozzle geometries (baseline circular, chevron, square, square-notched) using wind-tunnel tests and CFD.",
    tools: ["Experimental Testing", "Python Automation", "ANSYS Fluent", "FW-H Acoustic Model"],
    outcome: "Square Notched Nozzle showed fastest centreline velocity decay and largest low-frequency noise reduction; CFD trends matched experiments, validating the approach.",
    color: "violet",
  },
  {
    title: "Mixed-Compression Supersonic Intake — Design & Optimization",
    description:
      "Designed a mixed-compression intake for M=2.2 and optimised shock interactions via wedge analysis, Theta–Beta–Mach validation, cowl deflection and boundary-layer bleeding.",
    tools: ["ANSYS Fluent", "Shock Analysis", "Mesh Refinement", "Parametric Studies"],
    outcome: "Optimised cowl deflection (~5°) and a 4 mm bleed duct improved pressure recovery and shock stability while quantifying the trade-off with mass flow loss.",
    color: "cyan",
  },
  {
    title: "Multirole Fighter Aircraft — Conceptual & Structural Design",
    description:
      "Two-phase aircraft design project covering preliminary sizing, aerodynamic analyses, structural checks, and a complete 3D model integrating propulsion and landing gear.",
    tools: ["Autodesk Fusion", "ANSYS", "Preliminary Sizing", "Schrenk's Approximation"],
    outcome: "Produced a validated conceptual configuration with aerodynamic and structural assessments, selecting a twin-engine layout and NACA 64A006 section for high-speed performance.",
    color: "violet",
  },
  {
    title: "Aeromodelling — RC Payload Delivery Aircraft",
    description:
      "Team project to design, build and operate an RC aircraft capable of carrying and accurately releasing a specified payload under open-field wind conditions.",
    tools: ["Aircraft Design", "Flight Testing", "Stability Analysis"],
    outcome: "Delivered a robust payload-capable RC aircraft meeting dimensional and payload constraints with stable behaviour in natural wind.",
    color: "violet",
  },
];

const experience = [
  {
    role: "Research Intern — Free Jet Facility",
    org: "Madras Institute of Technology (Anna University), Chennai",
    period: "2024",
    points: [
      "Carried out wind‑tunnel tests on multiple nozzle geometries and measured centreline velocity decay using a pitot‑static probe and 3D traverse.",
      "Developed Python automation for large-scale experimental data conversion, processing and plotting to accelerate analysis.",
      "Performed CFD in ANSYS Fluent and applied the FW‑H acoustic analogy to correlate noise trends with experimental observations.",
    ],
  },
  {
    role: "Supersonic Intake Researcher",
    org: "Aerodynamics Research Project",
    period: "2023 – 2024",
    points: [
      "Led CFD design iterations for a mixed‑compression intake at M=2.2 using wedge shock theory and Theta–Beta–Mach validation.",
      "Optimised cowl deflection (1°–6° sweep) and investigated boundary‑layer bleeding; identified ~5° and a 4 mm bleed as near‑optimal trade-offs.",
      "Adopted a targeted mesh strategy with local refinement to capture shock–boundary layer interactions and validated pressure‑recovery trends.",
    ],
  },
  {
    role: "Aircraft Design Project Lead",
    org: "Student Aerospace Society / ADP I & II",
    period: "2023 – 2024",
    points: [
      "Managed the two‑phase conceptual and preliminary design of a multirole fighter, including mission sizing, weight estimation and engine selection.",
      "Performed aerodynamic sizing (Schrenk’s Approximation), airfoil selection (NACA 64A006) and structural checks using Autodesk Fusion and ANSYS.",
      "Integrated propulsion, landing gear and structural subsystems into a full 3D model and validated performance metrics across the flight envelope.",
    ],
  },
];

/* ─── tiny helpers ─────────────────────────────────────── */

function SectionPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-slate-300/90">
      {children}
    </span>
  );
}

function SectionHeader({
  idx, eyebrow, title, description,
}: { idx: string; eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-3 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-slate-400">
        <span className="h-px w-8 bg-gradient-to-r from-cyan-300 to-violet-300" />
        {eyebrow}
        <span className="ml-auto font-mono text-slate-600">0{idx}</span>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">{description}</p>
    </div>
  );
}

type PanelMode = "default" | "closed" | "expanded";

function MacWindowControls({
  title,
  mode,
  onClose,
  onReset,
  onExpand,
}: {
  title: string;
  mode: PanelMode;
  onClose: () => void;
  onReset: () => void;
  onExpand: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-white/8 pb-5">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label={`Close ${title}`}
          onClick={onClose}
          className="h-3.5 w-3.5 rounded-full border border-black/20 bg-[#ff5f57] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(0,0,0,0.35)] transition-transform hover:scale-110"
        />
        <button
          type="button"
          aria-label={`Reset ${title}`}
          onClick={onReset}
          className="h-3.5 w-3.5 rounded-full border border-black/20 bg-[#febc2e] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(0,0,0,0.35)] transition-transform hover:scale-110"
        />
        <button
          type="button"
          aria-label={`Expand ${title}`}
          onClick={onExpand}
          className="h-3.5 w-3.5 rounded-full border border-black/20 bg-[#28c840] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(0,0,0,0.35)] transition-transform hover:scale-110"
        />
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 text-[0.65rem] font-semibold uppercase tracking-[0.34em] text-slate-500">
        {title}
      </div>
      <span className="rounded-full border border-white/8 bg-white/5 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-slate-400">
        {mode === "expanded" ? "expanded" : mode === "closed" ? "closed" : "window"}
      </span>
    </div>
  );
}

function SkillGroupCard({ icon: Icon, title, summary, items }: (typeof skillGroups)[number]) {
  const theme = title === "Aerodynamics"
    ? { rail: "from-cyan-300/80 to-transparent", color: "#67e8f9", soft: "rgba(103,232,249,0.14)" }
    : title === "Simulation & Tools"
      ? { rail: "from-slate-200/80 to-transparent", color: "#e2e8f0", soft: "rgba(255,255,255,0.10)" }
      : { rail: "from-violet-300/80 to-transparent", color: "#c4b5fd", soft: "rgba(196,181,253,0.14)" };

  return (
    <div className="group relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-7 shadow-[0_22px_60px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/16 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.085),rgba(255,255,255,0.04))] h-full flex flex-col">
      <div className={`pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${theme.rail}`} />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.10),transparent_28%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-[18px] border border-white/10 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_24px_rgba(0,0,0,0.12)]`}>
            <Icon className="h-5 w-5" style={{ color: theme.color }} />
          </div>
          <div>
            <h3 className="text-[1.05rem] font-semibold tracking-[-0.02em] text-white">{title}</h3>
          </div>
        </div>
        <span className="mt-2 h-2 w-2 rounded-full" style={{ backgroundColor: theme.color, boxShadow: `0 0 12px ${theme.soft}` }} />
      </div>
      <p className="relative mt-5 text-sm leading-7 text-slate-300/90">{summary}</p>
      <ul className="relative mt-6 space-y-3 text-sm leading-7 text-slate-200/90">
        {items.map((item) => (
          <li key={item} className="flex gap-3 border-b border-white/8 pb-3 last:border-b-0 last:pb-0">
            <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ backgroundColor: theme.color }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ title, description, tools, outcome, color }: (typeof projects)[number]) {
  return (
    <article className="group flex h-full flex-col rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-6 shadow-[0_22px_60px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/16 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.085),rgba(255,255,255,0.04))]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-slate-400">Project</p>
          <h3 className="mt-2 text-base font-semibold leading-snug text-white">{title}</h3>
        </div>
        <div className="rounded-full border border-white/10 bg-white/8 p-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="h-3.5 w-3.5 text-slate-300" />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300/90">{description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tools.map((tool) => (
          <span key={tool} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-slate-200">
            {tool}
          </span>
        ))}
      </div>
      <div className="mt-auto pt-5">
        <div className="rounded-2xl border border-white/8 bg-black/20 p-4">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70 shadow-[0_0_12px_rgba(255,255,255,0.18)]" />
            <span className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-slate-500">Outcome</span>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-300">{outcome}</p>
        </div>
      </div>
    </article>
  );
}

function ExperienceCard({ role, org, period, points }: (typeof experience)[number]) {
  return (
    <article className="group rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-6 shadow-[0_22px_60px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 hover:border-white/16 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.085),rgba(255,255,255,0.04))]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-slate-400">Experience</p>
          <h3 className="mt-2 text-base font-semibold text-white">{role}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-400">
            <MapPin className="h-3 w-3" />{org}
          </p>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-slate-400">
          {period}
        </span>
      </div>
      <ul className="mt-5 space-y-2.5 text-sm leading-6 text-slate-300">
        {points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-2 h-1 w-1 flex-none rounded-full bg-white/70" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
function ScrambleText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState(text.split("").map(() => " ").join(""));
  const ref = useRef<HTMLSpanElement>(null);
  const hasRun = useRef(false);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || hasRun.current) return;
      hasRun.current = true;
      observer.disconnect();
      let iteration = 0;
      const interval = setInterval(() => {
        setDisplayed(
          text.split("").map((char, i) => {
            if (char === " ") return " ";
            if (i < iteration) return char;
            return chars[Math.floor(Math.random() * chars.length)];
          }).join("")
        );
        iteration += 0.4;
        if (iteration >= text.length) {
          setDisplayed(text);
          clearInterval(interval);
        }
      }, 40);
    }, { threshold: 1.0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref}>{displayed}</span>;
}
/* ─── main ─────────────────────────────────────────────── */

export default function App() {
  const rootRef = useRef<HTMLElement | null>(null);
  const heroZoneRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const [skillsMode, setSkillsMode] = useState<PanelMode>("default");
  const [projectsMode, setProjectsMode] = useState<PanelMode>("default");
  const [researchMode, setResearchMode] = useState<PanelMode>("default");
  const [contactMode, setContactMode] = useState<PanelMode>("default");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  

  // Scroll progress scoped to hero zone (video + hero-text + about)
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroZoneRef,
    offset: ["start start", "end end"],
  });

  // PiP: video shrinks only after about section (past 75% of hero zone)
  const pipScale   = useTransform(heroProgress, [0.75, 0.95], [1, 0.22]);
  const pipX       = useTransform(heroProgress, [0.75, 0.95], ["0%", "38vw"]);
  const pipY       = useTransform(heroProgress, [0.75, 0.95], ["0%", "-38vh"]);
  const pipRadius  = useTransform(heroProgress, [0.75, 0.95], [0, 20]);
  const pipOpacity = useTransform(heroProgress, [0.92, 1.0], [1, 0]);

  // (word-swap feature removed)

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({ duration: 1.15, lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9 });
    let frame = 0;
    const raf = (time: number) => { lenis.raf(time); frame = window.requestAnimationFrame(raf); };
    frame = window.requestAnimationFrame(raf);
    return () => { window.cancelAnimationFrame(frame); lenis.destroy(); };
  }, [reduceMotion]);

  const { scrollYProgress } = useScroll({ target: rootRef, offset: ["start start", "end end"] });
  const overallProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.15 });

  return (
    <main ref={rootRef} className="portfolio-shell relative isolate min-h-screen font-sans text-slate-100 bg-[#050608]">

      {/* scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-cyan-300 via-violet-300 to-cyan-300"
        style={{ scaleX: overallProgress }}
      />

      {/* ── NAV ── */}
      <nav className="fixed inset-x-0 top-0 z-50">
          <div className="mx-auto flex w-full items-center justify-between px-6 py-5 md:px-12 lg:px-16">
          <a href="#top" className="flex items-center gap-1.5 focus:outline-none">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="white" className="text-white">
              <path d="M12 2L2 22h4.5l2.25-5.5h6.5L17.5 22H22L12 2zm-1.25 11l2.25-5.5 2.25 5.5h-4.5z" />
              <path d="M0 13h9v2H0z" fill="white" />
            </svg>
            <span className="font-display text-xl font-bold tracking-wide text-white sm:text-2xl mt-1">
              ZEEZ
            </span>
          </a>
          <div className="hidden items-center gap-8 md:flex text-sm font-medium">
            {navItems.map((item) => (
              <a key={item.label} href={item.href}
                className="text-slate-300 transition-colors duration-200 hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileMenuOpen((s) => !s)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          <div className="hidden items-center gap-3 md:flex">
            <a href="#projects"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10 hover:border-white/20">
              View Work
            </a>
            <a href="mailto:hello@abdulazeez.aero"
              className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-black transition-all duration-200 hover:bg-slate-200">
              Hire Me
            </a>
          </div>
          {/* Mobile menu panel */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute left-0 right-0 top-full z-40 bg-[#050608] border-t border-white/6">
              <div className="flex flex-col gap-3 px-6 py-4">
                {navItems.map((item) => (
                  <a key={item.label} href={item.href} onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-slate-300 text-lg font-medium hover:text-white">
                    {item.label}
                  </a>
                ))}
                <div className="pt-3 border-t border-white/6">
                  <a href="mailto:hello@abdulazeez.aero" className="block rounded-md bg-white px-4 py-2 text-sm font-semibold text-black text-center">Hire Me</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* ═══════════════════════════════════════════════════════
          VIDEO WRAPPER — covers hero + hero-text + about
          The video is position:fixed inside, content scrolls over it
          A solid bg block at the bottom covers it once About ends
      ════════════════════════════════════════════════════════ */}
      <div id="top" ref={heroZoneRef} className="relative">

        {/* Fixed video — PiP on scroll */}
        <div className="sticky top-0 h-screen w-full overflow-hidden -z-10" aria-hidden="true"
          style={{ marginBottom: "-100vh" }}>
          <motion.div
            className="absolute inset-0 origin-top-right"
            style={{
              scale: pipScale,
              x: pipX,
              y: pipY,
              borderRadius: pipRadius,
              opacity: pipOpacity,
              overflow: "hidden",
            }}
          >
            <video
              className="h-full w-full object-cover"
              src={heroVideo}
              autoPlay muted loop playsInline
              poster={heroImage}
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050608] to-transparent" />
          </motion.div>
        </div>

        {/* ── HERO — first viewport, video fully visible ── */}
        <section className="relative flex min-h-screen flex-col items-center justify-end pb-16 text-center sm:pb-24 lg:pb-28 px-4">
          {/* scroll cue only — no text covering the face */}
          <div className="flex flex-col items-center gap-2 text-white/40 mb-2">
            <span className="text-[0.6rem] uppercase tracking-[0.32em]">Scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </div>
        </section>

        {/* ── HERO TEXT — scrolls over video ── */}
        <section className="relative z-10 flex flex-col items-center justify-center px-4 pt-20 pb-20 text-center">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col items-center gap-4 w-full"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.28em] text-slate-300 backdrop-blur">
              <MapPin className="h-3 w-3 text-cyan-300" /> Aerospace Engineer · Open to Work
            </span>

           <h1
  className="text-5xl uppercase text-white sm:text-7xl md:text-8xl lg:text-[7.5rem] xl:text-[9rem] leading-none"
  style={{ fontFamily: 'Prata', letterSpacing: '-0.02em' }}
>
  <ScrambleText text="ABDUL AZEEZ" />
</h1>
            {/* word-swap removed */}

            <div className="mt-2 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
              <span className="text-xl font-bold uppercase tracking-widest text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                ENGINEER <span className="hidden sm:inline text-white/40">—</span>
              </span>
              <RotatingCuboid />
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <span className="text-2xl font-bold text-white sm:text-3xl">{s.value}</span>
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-slate-400">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── ABOUT — still over video ── */}
        <section id="about" className="relative z-10 mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? undefined : { opacity: 0, y: 40 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-14"
          >
            <SectionHeader
              idx="1"
              eyebrow="About"
              title="A clear engineering story, not just a resume summary."
              description=""
            />

            <div className="space-y-7 text-lg font-normal leading-relaxed text-slate-300 sm:text-xl text-justify">
              <p>
                I recently completed my undergraduate degree in Aerospace Engineering at BSA Crescent, graduating with a 9.0+ GPA and a focused interest in aerodynamic performance.
                My strengths are at the intersection of fluid mechanics, numerical modelling, and clear technical reporting.
              </p>
              <p>
                I deliver validated simulation, efficient post‑processing, and concise technical explanations that highlight the key trade‑offs — prioritizing model fidelity and engineering correctness over presentation.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Specialty", value: "Aerodynamics & performance analysis" },
                { label: "Mindset",   value: "Research-led, concise, and validated" },
                { label: "Output",    value: "Technical notes that are easy to trust" },
              ].map(({ label, value }) => (
                <div key={label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 backdrop-blur">
                  <div className="text-[0.62rem] font-bold uppercase tracking-widest text-slate-500">{label}</div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black transition-all hover:bg-slate-200">
                See Projects <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a href="mailto:hello@abdulazeez.aero"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-white/10">
                Get in Touch <Mail className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </section>

      </div>
      {/* ═══ VIDEO ZONE ENDS — solid bg from here ═══ */}

      {/* ── SKILLS ── */}
      <section id="skills" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 bg-[#050608]">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="rounded-[34px] border border-white/8 bg-[#0a0c10]/80 p-5 sm:p-6 lg:p-7">
            <MacWindowControls
              title="Skills"
              mode={skillsMode}
              onClose={() => setSkillsMode("closed")}
              onReset={() => setSkillsMode("default")}
              onExpand={() => setSkillsMode((current) => (current === "expanded" ? "default" : "expanded"))}
            />
            {skillsMode !== "closed" && (
              <>
                <div className="grid gap-10 pt-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
                  <SectionHeader
                    idx="2"
                    eyebrow="Skills"
                    title="Aerodynamics, simulation, and programming in one coherent stack."
                    description="Built for iterative analysis — set up the model, run the case, validate the results, and turn data into a decision the team can trust."
                  />
                  <div className="max-w-xl lg:justify-self-end">
                    <p className="text-sm leading-7 text-slate-400 sm:text-base">
                      Styled like a Mac window: soft chrome, restrained contrast, and clear separation between overview and detail.
                    </p>
                  </div>
                </div>
                {skillsMode === "expanded" && (
                  <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                    Aerodynamics, modelling, and code are grouped here as one workflow, not three separate skills.
                  </div>
                )}
                <div className="mt-10 grid gap-4 lg:grid-cols-3 justify-items-center">
                  {skillGroups.map((group) => (
                    <div key={group.title} className="w-full max-w-3xl mx-auto">
                      <SkillGroupCard {...group} />
                    </div>
                  ))}
                </div>
              </>
            )}
            {skillsMode === "closed" && (
              <div className="mt-7 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                Panel closed. Press the green button for more explanation or yellow to restore the normal view.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 bg-[#050608]">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="rounded-[34px] border border-white/8 bg-[#0a0c10]/80 p-5 sm:p-6 lg:p-7">
            <MacWindowControls
              title="Projects"
              mode={projectsMode}
              onClose={() => setProjectsMode("closed")}
              onReset={() => setProjectsMode("default")}
              onExpand={() => setProjectsMode((current) => (current === "expanded" ? "default" : "expanded"))}
            />
            {projectsMode !== "closed" && (
              <>
                <div className="mt-7 flex flex-col gap-3 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
                  <div className="max-w-3xl mx-auto lg:mx-0">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-slate-500">03</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
                      Selected work that is realistic, measurable, and aerospace-specific.
                    </h2>
                  </div>
                  <p className="max-w-xl mx-auto text-sm leading-7 text-slate-400 sm:text-base lg:mx-0 lg:text-right">
                    Each project is presented like a clean desktop window: same weight, same spacing, and no noisy decoration.
                  </p>
                </div>
                {projectsMode === "expanded" && (
                  <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                    Open a project to see the toolset and measurable outcome as a single case-study block.
                  </div>
                )}
                <div className="mt-10 grid grid-cols-1 gap-6 items-stretch xl:grid-cols-2">
                  {projects.map((project, idx) => {
                    const isRight = idx === 3; // fourth project -> force to right column
                    const isCenterSpan = idx === 4; // fifth project -> span both columns and center

                    if (isCenterSpan) {
                      return (
                        <div key={project.title} className="w-full xl:col-span-2 flex justify-center">
                          <div className="w-full max-w-3xl">
                            <ProjectCard {...project} />
                          </div>
                        </div>
                      );
                    }

                    if (isRight) {
                      return (
                        <div key={project.title} className="w-full xl:col-start-2 xl:col-span-1 flex justify-end">
                          <div className="w-full max-w-3xl">
                            <ProjectCard {...project} />
                          </div>
                        </div>
                      );
                    }

                    return (
                      <div key={project.title} className="w-full">
                        <ProjectCard {...project} />
                      </div>
                    );
                  })}
                </div>
              </>
            )}
            {projectsMode === "closed" && (
              <div className="mt-7 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                Panel closed. Press the green button for the project explanation or yellow to reset.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── RESEARCH / EXPERIENCE ── */}
      <section id="research" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 bg-[#050608]">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="rounded-[34px] border border-white/8 bg-[#0a0c10]/80 p-5 sm:p-6 lg:p-7">
            <MacWindowControls
              title="Experience"
              mode={researchMode}
              onClose={() => setResearchMode("closed")}
              onReset={() => setResearchMode("default")}
              onExpand={() => setResearchMode((current) => (current === "expanded" ? "default" : "expanded"))}
            />
            {researchMode !== "closed" && (
              <>
                <div className="mt-7 flex flex-col gap-3 text-center lg:flex-row lg:items-end lg:justify-between lg:text-left">
                  <div className="max-w-3xl mx-auto lg:mx-0">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-slate-500">04</p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
                      Research habits and team contributions that make simulation useful.
                    </h2>
                  </div>
                  <p className="max-w-xl mx-auto text-sm leading-7 text-slate-400 sm:text-base lg:mx-0 lg:text-right">
                    Internship and research work that builds reliable engineering judgment, presented in the same calm visual system.
                  </p>
                </div>
                {researchMode === "expanded" && (
                  <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                    This section shows how the simulation work was validated, communicated, and used in team decisions.
                  </div>
                )}
                <div className="mt-10 grid grid-cols-1 gap-6">
                  {experience.map((entry) => (
                    <div key={`${entry.role}-${entry.period}`} className="w-full">
                      <ExperienceCard {...entry} />
                    </div>
                  ))}
                </div>
              </>
            )}
            {researchMode === "closed" && (
              <div className="mt-7 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                Panel closed. Press the green button for more explanation or yellow to reset.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="relative z-10 px-4 py-20 sm:px-6 lg:px-8 bg-[#050608]">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] p-5 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-2xl sm:p-7 lg:p-8">
          <div className="rounded-[34px] border border-white/8 bg-[#0a0c10]/80 p-5 sm:p-6 lg:p-7">
            <MacWindowControls
              title="Contact"
              mode={contactMode}
              onClose={() => setContactMode("closed")}
              onReset={() => setContactMode("default")}
              onExpand={() => setContactMode((current) => (current === "expanded" ? "default" : "expanded"))}
            />
            {contactMode !== "closed" && (
              <div className="grid gap-10 pt-7 text-center lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:text-left">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-slate-500">05</p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-[1.1]">
                    Open to roles and research conversations around aerodynamics.
                  </h2>
                  <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
                    If the work involves flow modelling, performance analysis, or making technical ideas usable — this is the right place to reach me.
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                    <a href="mailto:hello@abdulazeez.aero"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-slate-200 transition-all">
                      <Mail className="h-3.5 w-3.5" /> Send Email
                    </a>
                    <a href="https://linkedin.com/in/Abdul Azeez-aero" target="_blank" rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-all">
                      <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                    </a>
                    <a href="https://github.com" target="_blank" rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-all">
                      <Github className="h-3.5 w-3.5" /> GitHub
                    </a>
                  </div>
                  {contactMode === "expanded" && (
                    <div className="mt-6 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                      Use the email button for direct contact, or the links to review work and context.
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3 text-left">
                  {[
                    { label: "Email",    value: "hello@abdulazeez.aero",            href: "mailto:hello@abdulazeez.aero",                   icon: Mail     },
                    { label: "LinkedIn", value: "linkedin.com/in/Abdul Azeez-aero", href: "https://linkedin.com/in/Abdul Azeez-aero",        icon: Linkedin },
                    { label: "GitHub",   value: "github.com/Abdul Azeez-aero",      href: "https://github.com",                             icon: Github   },
                    { label: "Resume",   value: "Download PDF",                      href: "/Portfolio.docx",                               icon: FileText },
                  ].map(({ label, value, href, icon: Icon }) => (
                    <a key={label} href={href}
                      download={label === "Resume"}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 rounded-[24px] border border-white/10 bg-white/[0.055] px-5 py-4 shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/16 hover:bg-white/[0.075]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-xl border border-white/8 bg-white/8 p-2">
                          <Icon className="h-3.5 w-3.5 text-slate-200" />
                        </div>
                        <div>
                          <div className="text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-slate-500">{label}</div>
                          <div className="mt-0.5 text-sm text-slate-200">{value}</div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-300" />
                    </a>
                  ))}
                </div>
              </div>
            )}
            {contactMode === "closed" && (
              <div className="mt-7 rounded-2xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-300">
                Panel closed. Press the green button for more explanation or yellow to reset.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="mt-12 border-t border-white/8 px-4 py-10 bg-[#050608]">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-cyan-300/60" />
            <span className="font-medium">Abdul Azeez · Aerospace Engineering</span>
          </div>
          <div className="flex items-center gap-6">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-slate-300 transition-colors">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

    </main>
  );
}

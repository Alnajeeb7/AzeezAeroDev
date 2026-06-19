(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // src/App.tsx
  var import_react = __require("react");
  var import_lenis = __toESM(__require("lenis"), 1);
  var import_lucide_react = __require("lucide-react");
  var import_react2 = __require("motion/react");
  var import_jsx_runtime = __require("react/jsx-runtime");
  var import_meta = {};
  var heroVideo = new URL("../assets/draft_04.mp4", import_meta.url).href;
  var heroImage = new URL("../assets/image1.jpeg", import_meta.url).href;
  var aboutImage = new URL("../assets/image2.jpeg", import_meta.url).href;
  var projectImage = new URL("../assets/image3.jpeg", import_meta.url).href;
  var navItems = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Research", href: "#research" },
    { label: "Contact", href: "#contact" }
  ];
  var skillGroups = [
    {
      title: "Aerodynamics",
      summary: "Flow behavior, performance, and validation discipline.",
      items: [
        "CFD setup, mesh strategy, and solver validation",
        "Airfoil analysis, drag breakdown, and lift optimization",
        "Wind tunnel correlation and boundary-layer studies",
        "Flight mechanics and aircraft performance estimation"
      ]
    },
    {
      title: "Simulation & Tools",
      summary: "Production-grade modelling and engineering workflows.",
      items: [
        "ANSYS Fluent, OpenFOAM, and geometry prep",
        "MATLAB for parametric sweeps and post-processing",
        "Python for automation, plots, and data reduction",
        "SolidWorks / CATIA for flow-facing design iterations"
      ]
    },
    {
      title: "Programming",
      summary: "Clean, analytical, and automation-friendly code.",
      items: [
        "Python for scientific workflows and scripting",
        "MATLAB for numerical methods and modeling",
        "Data analysis, reporting, and reproducible notebooks",
        "Technical communication with concise engineering narratives"
      ]
    }
  ];
  var projects = [
    {
      title: "Airfoil Optimization for Higher Lift-to-Drag",
      description: "Built a CFD-driven workflow to compare camber and thickness variants across low-speed cruise conditions and identify the best trade-off between lift and drag.",
      tools: ["ANSYS Fluent", "Python", "Parametric Sweeps"],
      outcome: "Improved lift-to-drag by 11% versus the baseline section while keeping the stall margin intact."
    },
    {
      title: "UAV Wing Drag Reduction Study",
      description: "Evaluated wing-tip and planform refinements for a small UAV platform, focusing on pressure drag, induced drag, and endurance gains.",
      tools: ["OpenFOAM", "MATLAB", "Wind Tunnel Data"],
      outcome: "Reduced estimated parasitic drag by 6.4% and extended the endurance model by nearly nine minutes."
    },
    {
      title: "Supersonic Nozzle Flow Simulation",
      description: "Modeled compressible flow features to study shock-cell formation, pressure expansion, and solver stability in a simplified nozzle geometry.",
      tools: ["Compressible CFD", "Meshing", "Validation"],
      outcome: "Captured pressure gradients with a stable residual profile and matched reference shock patterns within 5%."
    },
    {
      title: "Wind Tunnel Correlation Report",
      description: "Compared experimental lift and drag measurements against CFD predictions to identify where modeling choices were under- or over-predicting performance.",
      tools: ["Experimental Analysis", "Curve Fitting", "Report Design"],
      outcome: "Closed the CFD-to-test gap to under 4% in lift coefficient and improved the repeatability of the final report."
    }
  ];
  var experience = [
    {
      role: "Aerodynamics Research Intern",
      org: "Flight Systems Research Lab",
      period: "2025",
      points: [
        "Prepared CFD meshes for wing and airfoil studies with repeatable grid-independence checks.",
        "Benchmarked turbulence-model choices and summarized validation outcomes for the team.",
        "Translated simulation output into presentation-ready performance recommendations."
      ]
    },
    {
      role: "Undergraduate Research Assistant",
      org: "University Wind Tunnel Facility",
      period: "2024 - 2025",
      points: [
        "Supported pressure and velocity data collection for low-speed aerodynamic experiments.",
        "Built MATLAB scripts to normalize data, remove noise, and visualize trends faster.",
        "Helped align test results with CFD baselines through tighter post-processing checks."
      ]
    },
    {
      role: "Performance Modeling Project Lead",
      org: "Student Aerospace Society",
      period: "2024",
      points: [
        "Led a small team working on endurance, thrust, and flight-envelope calculations.",
        "Kept the modeling chain lean so the team could iterate quickly during design reviews.",
        "Delivered concise technical notes for faculty and peer review sessions."
      ]
    }
  ];
  var contactLinks = [
    { label: "Email", value: "hello@abdulazeez.aero", href: "mailto:hello@abdulazeez.aero" },
    { label: "LinkedIn", value: "linkedin.com/in/Abdul Azeez-aero", href: "https://linkedin.com/in/Abdul Azeez-aero" }
  ];
  function SectionPill({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-slate-300/90", children });
  }
  function SkillGroupCard({ title, summary, items }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 hover:bg-white/[0.06]", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-semibold text-white", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(103,232,249,0.8)]" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm leading-6 text-slate-300", children: summary }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "mt-4 space-y-3 text-sm leading-6 text-slate-200", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gradient-to-r from-cyan-300 to-violet-300" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })
      ] }, item)) })
    ] });
  }
  function ProjectCard({ title, description, tools, outcome }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "group rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-5 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-1 hover:border-cyan-300/30", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-start justify-between gap-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "max-w-[16rem] text-lg font-semibold leading-tight text-white", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { className: "mt-1 h-5 w-5 text-cyan-200 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-3 text-sm leading-6 text-slate-300", children: description }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-4 flex flex-wrap gap-2", children: tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rounded-full border border-white/10 bg-black/20 px-3 py-1 text-[0.68rem] uppercase tracking-[0.22em] text-slate-300", children: tool }, tool)) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-4 rounded-2xl border border-cyan-300/15 bg-cyan-300/5 p-4 text-sm leading-6 text-slate-200", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.24em] text-cyan-200/80", children: "Outcome" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2", children: outcome })
      ] })
    ] });
  }
  function ExperienceCard({ role, org, period, points }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "relative rounded-[28px] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-300/70 via-violet-300/50 to-transparent" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3 pl-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "text-lg font-semibold text-white", children: role }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-1 text-sm text-slate-400", children: org })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rounded-full border border-white/8 bg-white/5 px-3 py-1 text-[0.7rem] uppercase tracking-[0.24em] text-slate-300", children: period })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "mt-4 space-y-3 pl-3 text-sm leading-6 text-slate-200", children: points.map((point) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-1.5 w-1.5 flex-none rounded-full bg-violet-300 shadow-[0_0_18px_rgba(196,181,253,0.7)]" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: point })
      ] }, point)) })
    ] });
  }
  function SectionHeader({
    index,
    eyebrow,
    title,
    description
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "max-w-3xl", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.3em] text-slate-400", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-gradient-to-r from-cyan-300 to-violet-300" }),
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { className: "mt-4 text-sm uppercase tracking-[0.28em] text-slate-500", children: [
        "0",
        index
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg", children: description })
    ] });
  }
  function App() {
    const rootRef = (0, import_react.useRef)(null);
    const reduceMotion = (0, import_react2.useReducedMotion)();
    (0, import_react.useEffect)(() => {
      if (reduceMotion) {
        return;
      }
      const lenis = new import_lenis.default({
        duration: 1.15,
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 0.9
      });
      let frame = 0;
      const raf = (time) => {
        lenis.raf(time);
        frame = window.requestAnimationFrame(raf);
      };
      frame = window.requestAnimationFrame(raf);
      return () => {
        window.cancelAnimationFrame(frame);
        lenis.destroy();
      };
    }, [reduceMotion]);
    const { scrollYProgress } = (0, import_react2.useScroll)({
      target: rootRef,
      offset: ["start start", "end end"]
    });
    const overallProgress = (0, import_react2.useSpring)(scrollYProgress, {
      stiffness: 90,
      damping: 24,
      mass: 0.15
    });
    const { scrollYProgress: heroScrollProgress } = (0, import_react2.useScroll)({
      target: rootRef,
      offset: ["start start", "end end"]
    });
    const heroOpacity = (0, import_react2.useTransform)(heroScrollProgress, [0, 0.08, 0.16], [1, 0.95, 0]);
    const heroY = (0, import_react2.useTransform)(heroScrollProgress, [0, 0.16], [0, 24]);
    const heroMotionStyle = reduceMotion ? void 0 : { opacity: heroOpacity, y: heroY };
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { ref: rootRef, className: "portfolio-shell relative isolate min-h-screen overflow-x-hidden bg-transparent text-slate-100", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "portfolio-noise pointer-events-none absolute inset-0 opacity-80" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.14),transparent_28%),radial-gradient(circle_at_30%_25%,rgba(167,139,250,0.12),transparent_28%),linear-gradient(180deg,rgba(5,6,8,0.1),rgba(5,6,8,0))]" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_react2.motion.div,
        {
          style: reduceMotion ? void 0 : { scaleX: overallProgress },
          className: "fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-cyan-300 via-violet-300 to-sky-100"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-[#050608]/75 backdrop-blur-xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: "#top", className: "group flex items-center gap-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-xs font-semibold tracking-[0.26em] text-cyan-100 shadow-[0_0_42px_rgba(103,232,249,0.12)]", children: "AA" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-sm font-medium text-white", children: "Abdul Azeez" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-xs uppercase tracking-[0.28em] text-slate-500", children: "Aerospace Engineering" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hidden items-center gap-2 lg:flex", children: navItems.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          "a",
          {
            href: item.href,
            className: "rounded-full border border-white/5 px-4 py-2 text-sm text-slate-300 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.04] hover:text-white",
            children: item.label
          },
          item.href
        )) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          "a",
          {
            href: "#contact",
            className: "inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-50 transition-transform duration-300 hover:-translate-y-0.5 hover:bg-cyan-300/15",
            children: [
              "Open Contact",
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed left-4 top-24 z-30 hidden h-[calc(100vh-7rem)] w-px bg-white/10 lg:block", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        import_react2.motion.div,
        {
          style: reduceMotion ? void 0 : { scaleY: overallProgress },
          className: "h-full origin-top bg-gradient-to-b from-cyan-300 via-violet-300 to-transparent"
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "top", className: "relative z-10 min-h-screen overflow-hidden px-4 pb-10 pt-28 sm:px-6 lg:px-8", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "pointer-events-none absolute inset-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "video",
            {
              className: "h-full w-full object-cover object-center opacity-70",
              src: heroVideo,
              autoPlay: true,
              muted: true,
              loop: true,
              playsInline: true,
              preload: "metadata",
              poster: heroImage
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.18),rgba(5,6,8,0.72)),radial-gradient(circle_at_top_left,rgba(125,211,252,0.12),transparent_30%),radial-gradient(circle_at_70%_20%,rgba(167,139,250,0.08),transparent_26%),linear-gradient(90deg,rgba(5,6,8,0.36),rgba(5,6,8,0.12)_42%,rgba(5,6,8,0.18))]" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_55%_40%,transparent_0%,transparent_42%,rgba(5,6,8,0.18)_66%,rgba(5,6,8,0.78)_100%)]" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl items-end lg:items-center", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
          import_react2.motion.div,
          {
            style: heroMotionStyle,
            className: "max-w-2xl pb-6 lg:pb-8",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionPill, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Sparkles, { className: "h-3.5 w-3.5 text-cyan-200" }),
                "Portfolio / Aerospace Graduate / 9.0+ CGPA"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { className: "mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.07em] text-white sm:text-6xl lg:text-7xl", children: "Aerodynamics Engineer | Designing Efficient Flight Systems" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-5 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl", children: "I am Abdul Azeez, an aerospace engineering graduate focused on fluid dynamics, aircraft performance, and the kind of model discipline that makes simulations useful in the real world." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-7 flex flex-wrap items-center gap-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "a",
                  {
                    href: "#about",
                    className: "inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-[#050608] transition-transform duration-300 hover:-translate-y-0.5",
                    children: [
                      "Start the story",
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.ArrowUpRight, { className: "h-4 w-4" })
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                  "a",
                  {
                    href: "#contact",
                    className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-slate-100 transition-colors duration-300 hover:bg-white/[0.08]",
                    children: "Contact"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-300", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rounded-full border border-white/8 bg-white/[0.03] px-3 py-1", children: "Fluid dynamics" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rounded-full border border-white/8 bg-white/[0.03] px-3 py-1", children: "CFD" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rounded-full border border-white/8 bg-white/[0.03] px-3 py-1", children: "Aircraft performance" })
              ] })
            ]
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050608] to-transparent" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "portfolio-content relative z-10", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "about", className: "relative z-10 -mt-20 px-4 py-20 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto max-w-7xl rounded-[36px] border border-white/8 bg-black/35 p-6 backdrop-blur-xl sm:p-8 lg:p-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            SectionHeader,
            {
              index: "01",
              eyebrow: "About",
              title: "A clear engineering story, not just a resume summary.",
              description: "I graduated in aerospace engineering with a 9.0+ CGPA and a consistent focus on aerodynamic performance. I am strongest where fluid mechanics, numerical modeling, and careful reporting meet a real design problem."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-10 grid gap-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-[34px] border border-white/8 bg-white/[0.03] p-7 backdrop-blur-xl sm:p-8", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl", children: "I work best on problems where performance has to be earned through model quality, not presentation noise. My output is usually a combination of simulation, post-processing, and an explanation that makes trade-offs obvious." }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 grid gap-4 sm:grid-cols-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-[24px] border border-white/8 bg-black/20 p-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.24em] text-slate-500", children: "Specialty" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm leading-6 text-slate-200", children: "Aerodynamics and performance analysis" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-[24px] border border-white/8 bg-black/20 p-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.24em] text-slate-500", children: "Mindset" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm leading-6 text-slate-200", children: "Research-led, concise, and validated" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-[24px] border border-white/8 bg-black/20 p-4", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.24em] text-slate-500", children: "Output" }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm leading-6 text-slate-200", children: "Technical notes that are easy to trust" })
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mt-8 grid gap-3 sm:grid-cols-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rounded-[24px] border border-white/8 bg-white/[0.02] p-4 text-sm leading-6 text-slate-300", children: "I prefer to keep the narrative sharp: what was studied, what changed, and what the result means." }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rounded-[24px] border border-white/8 bg-white/[0.02] p-4 text-sm leading-6 text-slate-300", children: "That keeps the portfolio clean and makes the technical depth visible without turning the page into a wall of cards." })
              ] })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "relative overflow-hidden rounded-[34px] border border-white/8 bg-black/25", children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "img",
                {
                  src: aboutImage,
                  alt: "Aerospace portrait texture",
                  loading: "lazy",
                  decoding: "async",
                  className: "h-full min-h-[26rem] w-full object-cover"
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,8,0.08),rgba(5,6,8,0.78)),radial-gradient(circle_at_top,rgba(103,232,249,0.12),transparent_32%),radial-gradient(circle_at_bottom,rgba(167,139,250,0.12),transparent_35%)]" }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 bottom-0 p-6 sm:p-7", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rounded-[24px] border border-white/10 bg-black/45 p-5 backdrop-blur-xl", children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.26em] text-slate-400", children: "Profile snapshot" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-lg font-medium text-white", children: "Aerospace graduate with 9.0+ CGPA" }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-2 text-sm leading-6 text-slate-300", children: "Focused on fluid dynamics, CFD, aircraft performance, and building models that stay useful under scrutiny." })
              ] }) })
            ] })
          ] })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "skills", className: "relative z-10 -mt-20 px-4 py-20 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto max-w-7xl rounded-[36px] border border-white/8 bg-black/32 p-6 backdrop-blur-xl sm:p-8 lg:p-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            SectionHeader,
            {
              index: "02",
              eyebrow: "Skills",
              title: "Aerodynamics, simulation, and programming in one coherent stack.",
              description: "The technical stack is built for iterative analysis: set up the model, run the case, validate the results, and turn the data into a decision the team can trust."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 grid gap-4 lg:grid-cols-3", children: skillGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            SkillGroupCard,
            {
              title: group.title,
              summary: group.summary,
              items: group.items
            },
            group.title
          )) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "projects", className: "relative z-10 -mt-20 px-4 py-20 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto max-w-7xl rounded-[36px] border border-white/8 bg-black/32 p-6 backdrop-blur-xl sm:p-8 lg:p-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            SectionHeader,
            {
              index: "03",
              eyebrow: "Projects",
              title: "Selected work that feels realistic, measurable, and aerospace-specific.",
              description: "Each project is presented as a clear case study: the goal, the tools used, and the outcome are easy to scan without losing the technical substance."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 grid gap-4 xl:grid-cols-2", children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            ProjectCard,
            {
              title: project.title,
              description: project.description,
              tools: project.tools,
              outcome: project.outcome
            },
            project.title
          )) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "research", className: "relative z-10 -mt-20 px-4 py-20 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto max-w-7xl rounded-[36px] border border-white/8 bg-black/32 p-6 backdrop-blur-xl sm:p-8 lg:p-10", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            SectionHeader,
            {
              index: "04",
              eyebrow: "Experience / Research",
              title: "Research habits and team contributions that make simulation useful.",
              description: "The goal here is to show the type of research and internship work that builds reliable engineering judgment without overstatement."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-10 grid gap-4", children: experience.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            ExperienceCard,
            {
              role: entry.role,
              org: entry.org,
              period: entry.period,
              points: entry.points
            },
            `${entry.role}-${entry.period}`
          )) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", { id: "contact", className: "relative z-10 -mt-20 px-4 py-20 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mx-auto max-w-7xl rounded-[36px] border border-white/8 bg-black/35 p-6 backdrop-blur-xl sm:p-8 lg:p-10", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:p-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionPill, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Telescope, { className: "h-3.5 w-3.5 text-violet-200" }),
              "Contact"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "mt-6 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl", children: "Open to roles and research conversations around aerodynamics." }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg", children: "If the work involves flow modeling, performance analysis, or a product-minded way to make technical ideas usable, this is the right place to reach me." })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid gap-3", children: [
            contactLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
              "a",
              {
                href: link.href,
                target: link.href.startsWith("http") ? "_blank" : void 0,
                rel: link.href.startsWith("http") ? "noreferrer" : void 0,
                className: "flex items-center justify-between gap-4 rounded-[24px] border border-white/8 bg-black/20 px-5 py-4 transition-colors duration-300 hover:bg-black/30",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "text-[0.68rem] uppercase tracking-[0.26em] text-slate-500", children: link.label }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-1 text-sm text-slate-100", children: link.value })
                  ] }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.Mail, { className: "h-5 w-5 text-cyan-200" })
                ]
              },
              link.label
            )),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rounded-[24px] border border-white/8 bg-black/20 p-5 text-sm leading-6 text-slate-300", children: "This portfolio is intentionally quiet: full-screen video in the hero, clear section blocks below, and no extra clutter competing for attention." })
          ] })
        ] }) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { className: "px-4 pb-10 sm:px-6 lg:px-8", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/8 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Abdul Azeez \xB7 Aerospace engineering portfolio" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Dark, minimal, and scroll-driven by design." })
        ] }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none fixed inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050608] to-transparent" })
    ] });
  }
})();

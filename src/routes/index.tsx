import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown, Download, Mail, Github, Linkedin, MapPin, ExternalLink, Phone,
  Database, BarChart3, Brain, Code2, Sparkles, ChevronUp, Sun, Moon,
  GraduationCap, Award, Trophy, Briefcase, LineChart,
  PieChart, Server, GitBranch, Activity, Loader2, Check,
} from "lucide-react";
import { Typewriter } from "@/components/portfolio/Typewriter";
import { Counter } from "@/components/portfolio/Counter";
import { useReveal, useCursorGlow } from "@/components/portfolio/hooks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ajaz Ahamad — Data Analyst" },
      { name: "description", content: "Portfolio of Ajaz Ahamad — Data Analyst. SQL, Python, ETL, DAX, predictive analytics." },
      { property: "og:title", content: "Ajaz Ahamad — Data Analyst" },
      { property: "og:description", content: "Turning raw data into business-ready insights. Dashboards, ETL pipelines, predictive analytics." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Portfolio,
});

const skillGroups = [
  {
    title: "Programming & Query",
    icon: Code2,
    color: "from-[#2563eb] to-[#06b6d4]",
    items: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 92 },
      { name: "Pandas", level: 88 },
      { name: "NumPy", level: 85 },
      { name: "Matplotlib", level: 82 },
    ],
  },
  {
    title: "Business Intelligence",
    icon: BarChart3,
    color: "from-[#06b6d4] to-[#8b5cf6]",
    items: [
      { name: "Power BI", level: 94 },
      { name: "DAX", level: 88 },
      { name: "Power Query", level: 86 },
      { name: "Excel", level: 90 },
      { name: "Plotly", level: 80 },
    ],
  },
  {
    title: "Analytics",
    icon: Brain,
    color: "from-[#2563eb] to-[#8b5cf6]",
    items: [
      { name: "EDA", level: 90 },
      { name: "Predictive Analytics", level: 84 },
      { name: "Statistics", level: 86 },
      { name: "Machine Learning", level: 82 },
    ],
  },
  {
    title: "Tools",
    icon: GitBranch,
    color: "from-[#06b6d4] to-[#2563eb]",
    items: [
      { name: "Git", level: 88 },
      { name: "GitHub", level: 90 },
      { name: "AWS", level: 80 },
      { name: "Jupyter Notebook", level: 92 },
      { name: "VS Code", level: 95 },
    ],
  },
];

function Particles() {
  // Deterministic-ish set
  const dots = Array.from({ length: 36 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + ((i * 7) % 4);
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const dur = 6 + ((i * 3) % 8);
        const delay = (i % 10) * 0.4;
        const colors = ["#06b6d4", "#2563eb", "#8b5cf6"];
        const c = colors[i % 3];
        return (
          <span
            key={i}
            className="absolute rounded-full opacity-60"
            style={{
              width: size, height: size, left: `${left}%`, top: `${top}%`,
              background: c, boxShadow: `0 0 ${size * 4}px ${c}`,
              animation: `float ${dur}s ease-in-out ${delay}s infinite`,
            }}
          />
        );
      })}
    </div>
  );
}

function FloatingChart({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div
      className={`glass absolute hidden rounded-2xl p-4 lg:block ${className}`}
      style={{ animation: `float 7s ease-in-out ${delay}s infinite` }}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Revenue</span>
        <span className="text-[10px] text-accent">+24.8%</span>
      </div>
      <svg viewBox="0 0 120 50" className="h-12 w-32">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 40 L20 30 L40 35 L60 20 L80 22 L100 10 L120 14 L120 50 L0 50 Z" fill="url(#g1)" />
        <path d="M0 40 L20 30 L40 35 L60 20 L80 22 L100 10 L120 14" stroke="#06b6d4" strokeWidth="1.5" fill="none" />
      </svg>
    </div>
  );
}

function FloatingKPI({ className = "", label, value, delay = 0 }: { className?: string; label: string; value: string; delay?: number }) {
  return (
    <div
      className={`glass absolute hidden rounded-2xl px-4 py-3 lg:block ${className}`}
      style={{ animation: `float 8s ease-in-out ${delay}s infinite` }}
    >
      <div className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">{label}</div>
      <div className="font-display text-2xl font-bold text-gradient-primary">{value}</div>
    </div>
  );
}

function FloatingBars({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div className={`glass absolute hidden rounded-2xl p-4 lg:block ${className}`} style={{ animation: `float 9s ease-in-out ${delay}s infinite` }}>
      <div className="mb-2 text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">Sales by Region</div>
      <div className="flex items-end gap-1.5 h-14">
        {[40, 70, 55, 90, 65, 80].map((h, i) => (
          <div key={i} className="w-3 rounded-sm" style={{ height: `${h}%`, background: `linear-gradient(180deg,#8b5cf6,#2563eb)` }} />
        ))}
      </div>
    </div>
  );
}

function NavBar({ theme, setTheme }: { theme: "dark" | "light"; setTheme: (t: "dark" | "light") => void }) {
  const links = [
    ["About", "about"], ["Skills", "skills"], ["Experience", "experience"],
    ["Projects", "projects"], ["Education", "education"], ["Contact", "contact"],
  ];
  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-auto mt-4 max-w-6xl px-4">
        <nav className="glass-strong flex items-center justify-between rounded-2xl px-4 py-3">
          <a href="#top" className="font-display flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#2563eb] to-[#8b5cf6] text-white">A</span>
            <span className="hidden sm:inline">Ajaz Ahamad</span>
          </a>
          <ul className="hidden items-center gap-1 md:flex">
            {links.map(([label, id]) => (
              <li key={id}>
                <a href={`#${id}`} className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-white/10"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden rounded-lg bg-gradient-to-r from-[#2563eb] to-[#06b6d4] px-4 py-2 text-sm font-medium text-white transition hover:opacity-90 sm:inline-block"
            >
              Hire Me
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0a1228] animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-transparent border-t-[#06b6d4] border-r-[#8b5cf6]" />
          <div className="absolute inset-2 grid place-items-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#8b5cf6] font-display font-bold text-white">A</div>
        </div>
        <div className="text-xs tracking-[0.4em] text-muted-foreground uppercase">Loading Portfolio</div>
      </div>
    </div>
  );
}

function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [showTop, setShowTop] = useState(false);
  const [dlState, setDlState] = useState<"idle" | "loading" | "done">("idle");
  const [dlProgress, setDlProgress] = useState(0);

  const handleDownloadResume = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (dlState === "loading") return;
    setDlState("loading");
    setDlProgress(0);
    try {
      const res = await fetch("/resume.pdf");
      if (!res.ok || !res.body) throw new Error("Failed to fetch");
      const total = Number(res.headers.get("Content-Length")) || 0;
      const reader = res.body.getReader();
      const chunks: Uint8Array[] = [];
      let received = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          received += value.length;
          if (total) setDlProgress(Math.min(99, Math.round((received / total) * 100)));
          else setDlProgress((p) => Math.min(95, p + 5));
        }
      }
      const blob = new Blob(chunks as BlobPart[], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Ajaz_Ahamad_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setDlProgress(100);
      setDlState("done");
      setTimeout(() => {
        setDlState("idle");
        setDlProgress(0);
      }, 1800);
    } catch {
      setDlState("idle");
      setDlProgress(0);
    }
  };

  useReveal();
  useCursorGlow();

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div id="top" className="bg-hero relative min-h-screen overflow-hidden text-foreground">
      {loading && <Loading />}

      {/* Background grid */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <NavBar theme={theme} setTheme={setTheme} />

      {/* HERO */}
      <section className="relative mx-auto flex min-h-screen max-w-6xl items-center px-4 pt-28 pb-16">
        <Particles />
        

        <div className="relative z-10 max-w-3xl animate-fade-up">
          <div className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 animate-pulse-glow rounded-full bg-accent" />
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="text-muted-foreground">Available for opportunities all over India</span>
          </div>

          <h1 className="font-display text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-gradient-primary">Ajaz Ahamad</span>
          </h1>
          <p className="font-display mt-4 text-xl font-semibold sm:text-2xl">
            Data Analyst
          </p>

          <div className="mt-6 min-h-[2.5rem] text-lg text-muted-foreground sm:text-xl">
            <Typewriter />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#06b6d4] px-6 py-3 font-medium text-white shadow-[var(--shadow-glow)] transition hover:scale-[1.03] hover:shadow-[var(--shadow-glow-cyan)]"
            >
              <BarChart3 className="h-4 w-4" /> View Projects
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              disabled={dlState === "loading"}
              aria-label="Download resume"
              className="glass relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-6 py-3 font-medium transition hover:scale-[1.03] hover:bg-white/10 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {dlState === "loading" && (
                <span
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#2563eb]/30 to-[#06b6d4]/30 transition-[width] duration-200"
                  style={{ width: `${dlProgress}%` }}
                  aria-hidden
                />
              )}
              <span className="relative inline-flex items-center gap-2">
                {dlState === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Downloading… {dlProgress}%
                  </>
                ) : dlState === "done" ? (
                  <>
                    <Check className="h-4 w-4 text-accent" />
                    Downloaded
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" /> Download Resume
                  </>
                )}
              </span>
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-medium transition hover:scale-[1.03] hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" /> Contact Me
            </a>
          </div>

          {/* stats */}
          <div className="mt-14 grid max-w-xl grid-cols-3 gap-4">
            {[
              { v: 100, s: "K+", l: "Records analyzed" },
              { v: 20, s: "+", l: "DAX measures" },
              { v: 84, s: "%", l: "Model accuracy" },
            ].map((x, i) => (
              <div key={i} className="glass rounded-2xl p-4">
                <div className="font-display text-3xl font-bold text-gradient-primary">
                  <Counter to={x.v} suffix={x.s} />
                </div>
                <div className="mt-1 text-xs text-muted-foreground">{x.l}</div>
              </div>
            ))}
          </div>
        </div>

        <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-accent" aria-label="Scroll down">
          <ArrowDown className="h-5 w-5 animate-float" />
        </a>
      </section>

      {/* ABOUT */}
      <Section id="about" eyebrow="01 — About" title={<>About <span className="text-gradient-primary">Me</span></>}>
        <div className="grid gap-8 md:grid-cols-5">
          <div className="reveal glass-strong rounded-3xl p-6 md:col-span-3 md:p-8">
            <p className="text-lg leading-relaxed text-muted-foreground">
              <span className="text-foreground font-medium">Data Analyst</span> with hands-on experience in
              SQL pipelines, Power BI dashboarding, DAX, Python analytics, ETL workflows, and predictive
              analytics. Passionate about converting raw data into business-ready insights and creating
              impactful analytical solutions.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: Database, label: "ETL & SQL" },
                { icon: PieChart, label: "Power BI / DAX" },
                { icon: Brain, label: "Predictive ML" },
                { icon: LineChart, label: "Dashboards" },
                { icon: Server, label: "Warehousing" },
                { icon: Activity, label: "EDA" },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm">
                  <c.icon className="h-4 w-4 text-accent" /> {c.label}
                </div>
              ))}
            </div>
          </div>
          <div className="reveal glass rounded-3xl p-6 md:col-span-2">
            <h3 className="font-display mb-5 text-lg font-semibold">Core Strengths</h3>
            {[
              { l: "Data Visualization", v: 92 },
              { l: "SQL & Modelling", v: 90 },
              { l: "Python Analytics", v: 88 },
              { l: "Predictive Analytics", v: 84 },
              { l: "ETL Engineering", v: 86 },
            ].map((s) => (
              <div key={s.l} className="mb-4 last:mb-0">
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-muted-foreground">{s.l}</span>
                  <span className="text-accent">{s.v}%</span>
                </div>
                <div className="skill-bar h-2 overflow-hidden rounded-full bg-white/5">
                  <span style={{ width: `${s.v}%`, animationDelay: "0.2s" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills" eyebrow="02 — Skills" title={<>Tech <span className="text-gradient-primary">Stack</span></>}>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.title} className="reveal glass group relative overflow-hidden rounded-2xl p-6 transition hover:-translate-y-1 hover:bg-white/[0.07]">
              <div className={`pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-gradient-to-br ${g.color} opacity-20 blur-3xl transition group-hover:opacity-40`} />
              <div className="mb-5 flex items-center gap-3">
                <div className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${g.color} text-white shadow-lg`}>
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold">{g.title}</h3>
              </div>
              <ul className="space-y-3">
                {g.items.map((it) => (
                  <li key={it.name}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span>{it.name}</span>
                      <span className="text-muted-foreground">{it.level}%</span>
                    </div>
                    <div className="skill-bar h-1.5 overflow-hidden rounded-full bg-white/5">
                      <span style={{ width: `${it.level}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience" eyebrow="03 — Experience" title={<>Work <span className="text-gradient-primary">Experience</span></>}>
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-accent/50 to-transparent md:left-1/2" />
          <TimelineItem
            side="right"
            company="HCL Technologies"
            role="Data Engineering & Visualization Trainee"
            date="Oct 2025 – Mar 2026"
            bullets={[
              "Trained in ETL pipeline design, star and snowflake schema modeling, and enterprise data warehousing concepts",
              "Built Power BI and Excel dashboards for sales and operational metrics using industry best practices",
            ]}
          />
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" eyebrow="04 — Projects" title={<>Featured <span className="text-gradient-primary">Projects</span></>}>
        <div className="grid gap-6 lg:grid-cols-2">
          <ProjectCard
            number="01"
            title="E-Commerce Funnel & Marketing ROI Analysis"
            subtitle="End-to-end user journey & marketing effectiveness"
            tech={["Python", "SQL", "Power BI", "DAX", "EDA"]}
            color="from-[#2563eb] to-[#06b6d4]"
            highlights={[
              "End-to-end analysis of e-commerce user journey data using Python and Pandas",
              "Identified conversion trends and marketing effectiveness",
              "Delivered actionable business recommendations",
              "Built an interactive Power BI dashboard for business insights",
            ]}
            mock={<DashMockA />}
          />
          <ProjectCard
            number="02"
            title="Fraud Detection Analysis"
            subtitle="Anomaly detection on financial transaction data"
            tech={["Python", "SQL", "Power BI", "DAX", "Scikit-learn"]}
            color="from-[#8b5cf6] to-[#06b6d4]"
            highlights={[
              "End-to-end analysis using PCA, KMeans Clustering, and Isolation Forest",
              "Data preprocessing, EDA, and visualization to surface anomalous patterns",
              "Dashboards showing fraud insights and risk indicators",
            ]}
            mock={<DashMockB />}
          />
          <ProjectCard
            number="03"
            title="Customer Churn Analysis Project"
            subtitle="Churn prediction & decision support dashboard"
            tech={["Python", "SQL", "Power BI", "DAX", "Scikit-learn"]}
            color="from-[#2563eb] to-[#8b5cf6]"
            highlights={[
              "Built a churn prediction system using Python and Machine Learning",
              "Identified churn patterns and generated actionable business insights",
              "Developed an interactive Power BI dashboard to support decision-making",
            ]}
            mock={<DashMockA />}
          />
        </div>
      </Section>

      {/* EDUCATION */}
      <Section id="education" eyebrow="05 — Education" title={<>Education & <span className="text-gradient-primary">Certifications</span></>}>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="reveal glass-strong rounded-2xl p-6 md:col-span-1">
            <GraduationCap className="mb-4 h-7 w-7 text-accent" />
            <h3 className="font-display text-lg font-semibold">B.Tech CSE (AI)</h3>
            <p className="mt-1 text-sm text-muted-foreground">Dr. A.P.J Abdul Kalam Technical University</p>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">2022 – 2026</span>
              <span className="rounded-full bg-accent/15 px-3 py-1 font-medium text-accent">CGPA 8.0/10</span>
            </div>
          </div>

          <div className="reveal glass rounded-2xl p-6 md:col-span-2">
            <Award className="mb-4 h-7 w-7 text-[#8b5cf6]" />
            <h3 className="font-display mb-4 text-lg font-semibold">Certifications</h3>
            <ul className="space-y-3 text-sm">
              {[
                
                ["Data Engineering & Visualization Training", "HCL Technologies"],
                ["Data Analytics Certificate", "Physics Wallah"],
              ].map(([t, o]) => (
                <li key={t} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="font-medium">{t}</span>
                  <span className="text-muted-foreground">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            { icon: Trophy, t: "Quick Heal Foundation", d: "Cyber Security Awareness Campaign" },
            { icon: Sparkles, t: "Press Delegate", d: "Cyber Hygiene MUN 2025" },
          ].map((a) => (
            <div key={a.t} className="reveal glass flex items-center gap-4 rounded-2xl p-5">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#2563eb] text-white">
                <a.icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-semibold">{a.t}</div>
                <div className="truncate text-sm text-muted-foreground">{a.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" eyebrow="06 — Contact" title={<>Let's <span className="text-gradient-primary">Connect</span></>}>
        <div className="reveal glass-strong relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#2563eb]/30 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#8b5cf6]/30 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-3xl font-bold sm:text-4xl">Have a project in mind?</h3>
              <p className="mt-3 text-muted-foreground">
                I'm open to data analyst roles, freelance dashboards, and analytics collaborations across India.
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-accent" /> Noida, India
              </div>
            </div>
            <div className="grid gap-3">
              <ContactLink href="mailto:ajazahmadajaj@gmail.com" icon={Mail} label="Email" value="ajazahmadajaj@gmail.com" />
              <ContactLink href="tel:+917317369177" icon={Phone} label="Phone" value="+91 73173 69177" />
              <ContactLink href="https://linkedin.com/in/ajaz-ahamad-7" icon={Linkedin} label="LinkedIn" value="linkedin.com/in/ajaz-ahamad-7" />
              <ContactLink href="https://github.com/AjazAh7317" icon={Github} label="GitHub" value="github.com/AjazAh7317" />
            </div>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 px-4 py-8 text-center text-sm text-muted-foreground">
        Designed and Developed by <span className="text-foreground font-medium">Ajaz Ahamad</span>
      </footer>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-30 grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#2563eb] to-[#06b6d4] text-white shadow-[var(--shadow-glow)] transition ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </div>
  );
}

function Section({
  id, eyebrow, title, children,
}: { id: string; eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-4 py-20 sm:py-28">
      <div className="reveal mb-12 max-w-2xl">
        <div className="mb-3 text-xs font-semibold tracking-[0.3em] text-accent uppercase">{eyebrow}</div>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

function TimelineItem({
  company, role, date, bullets,
}: { side: "left" | "right"; company: string; role: string; date: string; bullets: string[] }) {
  return (
    <div className="reveal relative pl-12 md:pl-0">
      <div className="absolute top-6 left-2 h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-[#06b6d4] to-[#8b5cf6] shadow-[0_0_20px_#06b6d4] md:left-1/2" />
      <div className="md:ml-auto md:w-[calc(50%-2rem)]">
        <div className="glass-strong rounded-2xl p-6">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <Briefcase className="h-4 w-4 text-accent" />
            <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">{date}</span>
          </div>
          <h3 className="font-display text-xl font-bold">{company}</h3>
          <div className="mt-1 text-sm text-accent">{role}</div>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {bullets.map((b) => (
              <li key={b} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  number, title, subtitle, tech, color, highlights, mock,
}: {
  number: string; title: string; subtitle: string; tech: string[];
  color: string; highlights: string[]; mock: React.ReactNode;
}) {
  return (
    <article className="reveal glass group relative overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1">
      <div className={`pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br ${color} opacity-20 blur-3xl transition group-hover:opacity-40`} />
      <div className="relative">
        <div className="mb-4 flex items-start justify-between">
          <span className={`font-display bg-gradient-to-br ${color} bg-clip-text text-3xl font-black text-transparent`}>{number}</span>
          <ExternalLink className="h-4 w-4 text-muted-foreground transition group-hover:text-accent" />
        </div>
        <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#0a1228]/60 p-4">
          {mock}
        </div>
        <h3 className="font-display text-xl font-bold sm:text-2xl">{title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        <div className="my-4 flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs">
              {t}
            </span>
          ))}
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          {highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ContactLink({
  href, icon: Icon, label, value,
}: { href: string; icon: typeof Mail; label: string; value: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:-translate-y-0.5 hover:border-accent hover:bg-white/[0.06]"
    >
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#2563eb] to-[#06b6d4] text-white">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-xs tracking-widest text-muted-foreground uppercase">{label}</div>
        <div className="truncate font-medium">{value}</div>
      </div>
      <ExternalLink className="h-4 w-4 text-muted-foreground transition group-hover:text-accent" />
    </a>
  );
}

function DashMockA() {
  return (
    <div className="grid gap-3">
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Revenue", "$1.24M", "#06b6d4"],
          ["Churn", "8.2%", "#8b5cf6"],
          ["LTV", "$842", "#2563eb"],
        ].map(([l, v, c]) => (
          <div key={l} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <div className="text-[9px] tracking-widest text-muted-foreground uppercase">{l}</div>
            <div className="font-display text-base font-bold" style={{ color: c }}>{v}</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 200 70" className="h-20 w-full">
        <defs>
          <linearGradient id="pa1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="pa2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 50 L25 42 L50 46 L75 30 L100 34 L125 22 L150 26 L175 14 L200 18 L200 70 L0 70 Z" fill="url(#pa1)" />
        <path d="M0 50 L25 42 L50 46 L75 30 L100 34 L125 22 L150 26 L175 14 L200 18" stroke="#06b6d4" strokeWidth="1.5" fill="none" />
        <path d="M0 60 L25 55 L50 58 L75 48 L100 52 L125 44 L150 48 L175 38 L200 42" stroke="#8b5cf6" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />
      </svg>
    </div>
  );
}

function DashMockB() {
  const data = [55, 70, 45, 88, 60, 72, 95, 68, 80, 50, 78, 92];
  return (
    <div className="grid gap-3">
      <div className="flex items-center justify-between text-[10px] tracking-widest text-muted-foreground uppercase">
        <span>Sales by month</span>
        <span className="text-accent">FY 2025</span>
      </div>
      <div className="flex h-24 items-end gap-1">
        {data.map((h, i) => (
          <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `linear-gradient(180deg,#06b6d4,#2563eb)`, opacity: 0.6 + (i % 3) * 0.13 }} />
        ))}
      </div>
      <div className="grid grid-cols-4 gap-2 text-center">
        {[["North", "32%"], ["South", "26%"], ["East", "22%"], ["West", "20%"]].map(([r, p]) => (
          <div key={r} className="rounded-lg border border-white/10 bg-white/[0.03] py-1.5">
            <div className="text-[9px] text-muted-foreground">{r}</div>
            <div className="text-xs font-bold text-accent">{p}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Printer,
  Send,
  Sparkles,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import {
  FILTER_OPTIONS,
  PROJECTS,
  TECH_STACK,
  TIMELINE,
} from "./data/portfolioData.js";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio_theme") === "light"
        ? "light"
        : "dark";
    } catch {
      return "dark";
    }
  });
  const [heroTab, setHeroTab] = useState("stack");
  const [activeFilter, setActiveFilter] = useState("All");
  const [timelineTab, setTimelineTab] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  // Animated mobile drawer state
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Toast & contact form state
  const [toastMsg, setToastMsg] = useState("");
  const [contactStatus, setContactStatus] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        setResumeOpen(false);
        if (drawerMounted) closeMobileDrawer();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerMounted]);

  const showToast = (msg) => {
    setToastMsg(msg);
    clearTimeout(window._portfolioToastTimer);
    window._portfolioToastTimer = setTimeout(() => setToastMsg(""), 2400);
  };

  const openMobileDrawer = () => {
    setDrawerMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawerOpen(true));
    });
  };

  const closeMobileDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setDrawerMounted(false), 300);
  };

  const copyEmail = () => {
    const email = "aldwinbarba@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast("Copied aldwinbarba@gmail.com"))
        .catch(() => showToast(`Email: ${email}`));
    } else {
      showToast(`Email: ${email}`);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formState;
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );
    const mailtoLink = document.createElement("a");
    mailtoLink.href = `mailto:aldwinbarba@gmail.com?subject=${subject}&body=${body}`;
    mailtoLink.click();

    setContactStatus(
      "Opening your email app to send to aldwinbarba@gmail.com...",
    );
    showToast("Opening email client...");
    setFormState({ name: "", email: "", message: "" });
  };

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tags.includes(activeFilter));

  const filteredTimeline =
    timelineTab === "all"
      ? TIMELINE
      : TIMELINE.filter((item) => item.type === timelineTab);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-obsidian dark:text-zinc-100 transition-colors duration-300">
      {/* Ambient Background Glow */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[820px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/12 blur-[120px]" />
        <div className="absolute top-[45%] -right-40 h-[400px] w-[400px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/10 blur-[120px]" />
        <div className="absolute inset-0 grid-bg" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-white/10 bg-white/80 dark:bg-obsidian/80 glass-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white font-mono text-sm font-bold shadow-sm group-hover:scale-105 transition-transform">
              AB
            </div>
            <span className="font-semibold tracking-tight text-zinc-900 dark:text-white">
              Aldwin Barba
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <a
              href="#about"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-500" />
              Resume
            </button>
            <button
              type="button"
              aria-label="Toggle color theme"
              onClick={() =>
                setTheme((prev) => (prev === "dark" ? "light" : "dark"))
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={openMobileDrawer}
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 bg-white dark:bg-white/5 text-zinc-700 dark:text-zinc-300"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Slide-In Drawer */}
      {drawerMounted && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            onClick={closeMobileDrawer}
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
              drawerOpen ? "opacity-100" : "opacity-0"
            }`}
          />
          <aside
            className={`relative ml-auto flex h-full w-72 max-w-[82vw] flex-col justify-between border-l border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-5 shadow-2xl transition-transform duration-300 ease-out ${
              drawerOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div>
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 text-white font-mono text-xs font-bold">
                    AB
                  </div>
                  <span className="text-sm font-semibold text-zinc-900 dark:text-white">
                    Menu
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeMobileDrawer}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="mt-5 space-y-1.5">
                <a
                  href="#about"
                  onClick={closeMobileDrawer}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <User className="w-4 h-4 text-cyan-500" />
                  About
                </a>
                <a
                  href="#projects"
                  onClick={closeMobileDrawer}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <FolderGit2 className="w-4 h-4 text-cyan-500" />
                  Projects
                </a>
                <a
                  href="#experience"
                  onClick={closeMobileDrawer}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <Briefcase className="w-4 h-4 text-cyan-500" />
                  Experience
                </a>
                <a
                  href="#contact"
                  onClick={closeMobileDrawer}
                  className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors"
                >
                  <Mail className="w-4 h-4 text-cyan-500" />
                  Contact
                </a>
              </nav>
            </div>
            <div className="border-t border-zinc-200 dark:border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  closeMobileDrawer();
                  setResumeOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 dark:bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition-all"
              >
                <FileText className="w-4 h-4" />
                Preview Resume
              </button>
            </div>
          </aside>
        </div>
      )}

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero Section */}
        <section className="py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500" />
                </span>
                CS Graduate • STI College • Full-Stack Developer
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1]">
                Building clean web apps &amp;{" "}
                <span className="bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500 bg-clip-text text-transparent">
                  reliable backends.
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                I&apos;m{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                  Aldwin Barba
                </span>
                , a Computer Science graduate from STI College. I build
                interactive web applications and backend services using{" "}
                <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
                  Python
                </span>
                ,{" "}
                <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
                  Node.js
                </span>
                , and{" "}
                <span className="font-mono text-sm text-cyan-600 dark:text-cyan-400">
                  React
                </span>
                —with a focus on problem solving, teamwork, and reliable
                delivery.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-cyan-400 px-5 py-3 text-sm font-semibold text-white dark:text-zinc-950 shadow-sm hover:opacity-90 transition-all"
                >
                  Explore Projects
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 dark:border-white/15 bg-white dark:bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-white/10 transition-all"
                >
                  <FileText className="w-4 h-4 text-cyan-500" />
                  Preview Resume
                </button>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 px-4 py-3 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20 transition-all"
                >
                  <Copy className="w-4 h-4" />
                  <span>aldwinbarba@gmail.com</span>
                </button>
              </div>
            </div>

            {/* Interactive Developer Profile Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/90 dark:bg-surface/90 shadow-xl overflow-hidden glass-card">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-white/10 px-4 py-3 bg-zinc-100/70 dark:bg-white/[0.03]">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-1 rounded-lg bg-zinc-200/70 dark:bg-black/40 p-0.5 text-xs font-mono">
                    <button
                      type="button"
                      onClick={() => setHeroTab("stack")}
                      className={`rounded-md px-2.5 py-1 transition-all ${
                        heroTab === "stack"
                          ? "bg-white dark:bg-white/10 text-zinc-900 dark:text-white font-medium shadow-sm"
                          : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      stack.json
                    </button>
                    <button
                      type="button"
                      onClick={() => setHeroTab("strengths")}
                      className={`rounded-md px-2.5 py-1 transition-all ${
                        heroTab === "strengths"
                          ? "bg-white dark:bg-white/10 text-zinc-900 dark:text-white font-medium shadow-sm"
                          : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      focus.ts
                    </button>
                  </div>
                </div>
                <div className="p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto">
                  {heroTab === "stack" ? (
                    <pre className="text-zinc-800 dark:text-zinc-200">
                      <code>
                        <span className="text-zinc-400">{"{"}</span>
                        {"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          &quot;developer&quot;
                        </span>
                        :{" "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;Aldwin Barba&quot;
                        </span>
                        ,{"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          &quot;degree&quot;
                        </span>
                        :{" "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;B.S. Computer Science&quot;
                        </span>
                        ,{"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          &quot;almaMater&quot;
                        </span>
                        :{" "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;STI College&quot;
                        </span>
                        ,{"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          &quot;coreStack&quot;
                        </span>
                        : [{"\n    "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;Python&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;Node.js&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;React&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;FastAPI&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;Postgres&quot;
                        </span>
                        {"\n  "}],
                        {"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          &quot;github&quot;
                        </span>
                        :{" "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;@alixnn02&quot;
                        </span>
                        {"\n"}
                        <span className="text-zinc-400">{"}"}</span>
                      </code>
                    </pre>
                  ) : (
                    <pre className="text-zinc-800 dark:text-zinc-200">
                      <code>
                        <span className="text-indigo-600 dark:text-indigo-400">
                          export const
                        </span>{" "}
                        engineeringFocus ={" "}
                        <span className="text-zinc-400">{"{"}</span>
                        {"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          strengths
                        </span>
                        : [{"\n    "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;Problem solving&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;Teamwork &amp; communication&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;Testing &amp; QA&quot;
                        </span>
                        ,{"\n    "}
                        <span className="text-emerald-600 dark:text-emerald-400">
                          &quot;CI / CD basics&quot;
                        </span>
                        {"\n  "}],
                        {"\n  "}
                        <span className="text-cyan-600 dark:text-cyan-400">
                          mindset
                        </span>
                        :{" "}
                        <span className="text-amber-600 dark:text-amber-300">
                          &quot;Clean, reliable delivery&quot;
                        </span>
                        {"\n"}
                        <span className="text-zinc-400">{"}"}</span>;
                      </code>
                    </pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid: About & Toolkit */}
        <section
          id="about"
          className="py-14 border-t border-zinc-200/80 dark:border-white/10"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
                01 / About &amp; Toolkit
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Engineering with clarity &amp; reliability
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-7 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                  About Me
                </h3>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  I&apos;m Aldwin Barba, a Computer Science graduate from STI
                  College. I enjoy building clean, reliable software — from
                  user-friendly React frontends to Python and Node.js backends.
                  I value pragmatic problem solving, strong collaboration, and
                  continuous learning.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-zinc-100 dark:border-white/10">
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    4+
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    Core Projects
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    Full-Stack
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    React · Node · Python
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    B.S. CS
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    STI College
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-6 sm:p-7 space-y-5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                Core Strengths
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-zinc-900 dark:text-white font-medium">
                      Problem solving
                    </strong>{" "}
                    — breaking down complex workflows into clean, maintainable
                    systems.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-zinc-900 dark:text-white font-medium">
                      Teamwork &amp; communication
                    </strong>{" "}
                    — collaborating across code reviews and Agile ceremonies.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-zinc-900 dark:text-white font-medium">
                      Testing &amp; quality assurance
                    </strong>{" "}
                    — unit and integration tests for release confidence.
                  </span>
                </li>
                <li className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                  <span>
                    <strong className="text-zinc-900 dark:text-white font-medium">
                      CI / CD basics
                    </strong>{" "}
                    — structured delivery and reliable deployment pipelines.
                  </span>
                </li>
              </ul>
            </div>

            <div className="md:col-span-12 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                    Primary Tech Stack
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Languages, frameworks, and databases I ship with
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-1.5 font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          className="py-14 border-t border-zinc-200/80 dark:border-white/10"
        >
          <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
                02 / Selected Work
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Projects
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                Hand-picked examples demonstrating product thinking, code
                quality, and deployment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTER_OPTIONS.map((tag) => {
                const active = activeFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveFilter(tag)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-zinc-900 dark:bg-cyan-400 text-white dark:text-zinc-950 shadow-sm"
                        : "border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-zinc-300 dark:border-white/15 p-10 text-center text-sm text-zinc-500">
                No projects match &quot;{activeFilter}&quot;.
              </div>
            ) : (
              filteredProjects.map((p) => (
                <article
                  key={p.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-2.5 py-1 text-[11px] font-medium text-white">
                      {p.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {p.summary}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {p.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-zinc-100 dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                          >
                            {t}
                          </span>
                        ))}
                        {p.tags.length > 4 && (
                          <span className="rounded-md bg-zinc-100 dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
                            +{p.tags.length - 4}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(p)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-900 dark:text-white hover:bg-zinc-900 hover:text-white dark:hover:bg-cyan-400 dark:hover:text-zinc-950 transition-all"
                      >
                        View Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* Experience & Education */}
        <section
          id="experience"
          className="py-14 border-t border-zinc-200/80 dark:border-white/10"
        >
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
                03 / Background
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Experience &amp; Education
              </h2>
            </div>
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-1 text-xs font-medium">
              {["all", "experience", "education"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTimelineTab(tab)}
                  className={`rounded-lg px-3 py-1.5 capitalize transition-all ${
                    timelineTab === tab
                      ? "bg-zinc-900 dark:bg-cyan-400 text-white dark:text-zinc-950"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredTimeline.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-6 sm:p-7 transition-colors hover:border-zinc-300 dark:hover:border-white/20"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-cyan-600 dark:text-cyan-400 font-medium">
                      {item.org}
                    </p>
                  </div>
                  <span className="self-start sm:self-auto rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-1 font-mono text-xs text-zinc-600 dark:text-zinc-300">
                    {item.badge}
                  </span>
                </div>
                <ul className="space-y-2 mb-4">
                  {item.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-500 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-zinc-100 dark:bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-14 border-t border-zinc-200/80 dark:border-white/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-2">
                  04 / Contact
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  Let&apos;s build something together
                </h2>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  Have a project, role, or collaboration in mind? Reach out
                  directly via email or send a quick message using the form.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        Email
                      </div>
                      <div className="truncate text-sm font-medium text-zinc-900 dark:text-white">
                        aldwinbarba@gmail.com
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="ml-2 shrink-0 rounded-lg border border-zinc-200 dark:border-white/10 px-2.5 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                  >
                    Copy
                  </button>
                </div>

                <a
                  href="https://github.com/alixnn02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-4 hover:border-cyan-500/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-white/5 text-zinc-800 dark:text-zinc-200">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        GitHub
                      </div>
                      <div className="text-sm font-medium text-zinc-900 dark:text-white">
                        @alixnn02
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-500 transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/search/results/all/?keywords=Aldwin%20Barba"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-4 hover:border-cyan-500/40 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">
                        LinkedIn
                      </div>
                      <div className="text-sm font-medium text-zinc-900 dark:text-white">
                        Aldwin Barba
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-cyan-500 transition-colors" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-surface p-6 sm:p-8 space-y-5 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Jane Doe"
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/30 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Your email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="jane@example.com"
                      className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/30 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-black/30 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-white placeholder-zinc-400 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                  {contactStatus && (
                    <span className="text-xs text-emerald-600 dark:text-emerald-400">
                      {contactStatus}
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-200/80 dark:border-white/10 mt-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 py-8 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© 2026 Aldwin Barba. Built with React &amp; Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Back to top
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-zinc-900 dark:hover:text-white transition-colors"
            >
              Resume
            </button>
          </div>
        </div>
      </footer>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface shadow-2xl">
            <button
              type="button"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <span className="inline-block rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-600 dark:text-cyan-400 mb-2">
                  {selectedProject.badge}
                </span>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  {selectedProject.summary}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                  Key Highlights
                </h4>
                <ul className="space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2.5">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/5 px-3 py-1 font-mono text-xs text-zinc-800 dark:text-zinc-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {(selectedProject.repoUrl || selectedProject.demoUrl) && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-zinc-200 dark:border-white/10">
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-50 dark:bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                    </a>
                  )}
                  {selectedProject.demoUrl && (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 dark:bg-cyan-400 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition-all"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Interactive Resume Modal */}
      {resumeOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setResumeOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-white/15 bg-white dark:bg-surface shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 dark:border-white/10 bg-white/95 dark:bg-surface/95 px-6 py-4 backdrop-blur">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-500" />
                <span className="font-semibold text-sm text-zinc-900 dark:text-white">
                  Aldwin Barba — Resume Preview
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:opacity-90 transition-all"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  aria-label="Close resume preview"
                  onClick={() => setResumeOpen(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-white/10 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              id="resume-printable"
              className="p-6 sm:p-8 space-y-6 text-sm text-zinc-700 dark:text-zinc-300"
            >
              <div className="border-b border-zinc-200 dark:border-white/10 pb-4">
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  Aldwin Barba
                </h2>
                <p className="text-cyan-600 dark:text-cyan-400 font-medium">
                  Computer Science Graduate • Full-Stack Developer
                </p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>aldwinbarba@gmail.com</span>
                  <span>GitHub: github.com/alixnn02</span>
                  <span>STI College — B.S. Computer Science</span>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Summary
                </h3>
                <p className="leading-relaxed">
                  Computer Science graduate from STI College who builds
                  interactive web applications and backend services. Core stack
                  includes Python, Node.js, and React, with strong emphasis on
                  problem solving, teamwork, testing, and reliable delivery.
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Experience
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex flex-wrap justify-between font-semibold text-zinc-900 dark:text-white">
                      <span>
                        Web Development Intern — Gamma Oracle Dimension Inc.
                      </span>
                      <span className="text-xs font-normal text-zinc-500">
                        March 2026 – May 2026
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm">
                      <li>
                        Collaborated on frontend components and testing for
                        internal web apps.
                      </li>
                      <li>
                        Implemented responsive UI components using React and
                        Tailwind CSS.
                      </li>
                      <li>
                        Wrote unit and integration tests to improve release
                        confidence.
                      </li>
                      <li>
                        Participated in code reviews and Agile team ceremonies.
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between font-semibold text-zinc-900 dark:text-white">
                      <span>Code Green Digital Solution Hackathon (DICT)</span>
                      <span className="text-xs font-normal text-zinc-500">
                        August 8, 2026
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm">
                      <li>
                        Collaborated with a team to develop GreenLeenk, a web
                        platform promoting recycling, reuse, repair, and other
                        circular economy initiatives.
                      </li>
                      <li>
                        Built features for organizations to publish initiatives
                        and track community contributions.
                      </li>
                      <li>
                        Presented the solution as a way to help communities
                        participate in sustainable activities.
                      </li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between font-semibold text-zinc-900 dark:text-white">
                      <span>Capstone Project — Lingua</span>
                      <span className="text-xs font-normal text-zinc-500">
                        Full-Stack Lead
                      </span>
                    </div>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-xs sm:text-sm">
                      <li>
                        Built booking and itinerary flows with a React frontend.
                      </li>
                      <li>
                        Implemented speech-to-speech and speech-to-text
                        translation to support multilingual conversations.
                      </li>
                      <li>
                        Added pronunciation practice and reading exercises for
                        language learners.
                      </li>
                      <li>
                        Integrated FastAPI/Node.js backend APIs, Postgres, and
                        automated tests for reliability.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                  Education &amp; Technical Skills
                </h3>
                <p className="font-semibold text-zinc-900 dark:text-white">
                  B.S. Computer Science — STI College (Graduated)
                </p>
                <p className="mt-2 text-xs sm:text-sm">
                  <strong className="text-zinc-900 dark:text-white">
                    Tech Stack:
                  </strong>{" "}
                  Python, Node.js, JavaScript, TypeScript, Java, springboot,
                  React, FastAPI, Postgres, MySQL, HTML, Tailwind CSS
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-zinc-200 dark:border-white/15 bg-zinc-900 dark:bg-white px-4 py-2.5 text-xs font-medium text-white dark:text-zinc-900 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}

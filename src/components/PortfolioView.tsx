"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Plus,
  Sparkles,
  ExternalLink,
  Globe,
  Wrench,
  Target,
} from "lucide-react";
import {
  CAPABILITIES,
  CORE_SKILLS,
  FAQS,
  LANGUAGES,
  PLATFORMS_TOOLS,
  PROCESS_PHASES,
  PROFILE,
  PROJECTS,
  ProjectItem,
  RoleCategory,
} from "@/data/portfolio";
import { DiscordIcon, TelegramIcon, XIcon } from "./SocialIcons";

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FilterTab = "All" | RoleCategory;

interface TrailItem {
  uid: number;
  x: number;
  y: number;
  rotate: number;
  logo: string;
  logoBg: string;
  logoPadding?: string;
  name: string;
}

/* -------------------------------------------------------------------------- */
/* Animated Count-Up Stat                                                     */
/* -------------------------------------------------------------------------- */
function CountUpNumber({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setVal(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Sticky Stacking Featured Project Card                                      */
/* -------------------------------------------------------------------------- */
function StackingProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const isLast = index === total - 1;
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.93]);
  const dimOpacity = useTransform(
    scrollYProgress,
    [0, 1],
    [0, isLast ? 0 : 0.42]
  );

  return (
    <div
      ref={containerRef}
      className="sticky top-20 mb-6 sm:top-24 sm:mb-8"
      style={{ zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, backgroundColor: project.cardTint }}
        className="relative overflow-hidden rounded-[20px] border border-[#0e0e0e]/15 p-6 shadow-sm sm:p-10"
      >
        <motion.div
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#0e0e0e]"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono-ed rounded-full border border-[#0e0e0e]/20 bg-white/80 px-3 py-1 text-xs font-medium text-[#0e0e0e]">
                {project.num} / FEATURED
              </span>
              <span className="font-mono-ed rounded-full bg-[#0e0e0e] px-3 py-1 text-xs font-medium text-white">
                {project.role}
              </span>
              <span className="font-mono-ed text-xs uppercase tracking-wider text-[#2a2927]">
                {project.sector}
              </span>
            </div>

            <h3 className="font-display mt-5 text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#0e0e0e] sm:text-7xl">
              {project.name}
            </h3>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#2a2927] sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.highlights.map((h) => (
                <span
                  key={h}
                  className="font-mono-ed rounded-lg border border-[#0e0e0e]/15 bg-white/75 px-3 py-1.5 text-xs font-medium text-[#0e0e0e]"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="mt-7">
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#0e0e0e] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#ff4d1f]"
              >
                Visit {project.name}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="flex items-center justify-center lg:col-span-5">
            <div className="flex aspect-square w-full max-w-[260px] flex-col items-center justify-center rounded-2xl border border-[#0e0e0e]/15 bg-white p-8 shadow-sm sm:max-w-[300px]">
              <div
                className={`flex h-32 w-32 items-center justify-center overflow-hidden rounded-2xl border border-[#0e0e0e]/10 sm:h-40 sm:w-40 ${project.logoBg} ${
                  project.logoPadding || ""
                }`}
              >
                <img
                  src={project.logo}
                  alt={`${project.name} official logo`}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="font-mono-ed mt-4 text-[11px] uppercase tracking-widest text-[#6e6a63]">
                Official Ecosystem Partner
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main Editorial Portfolio View                                              */
/* -------------------------------------------------------------------------- */
export default function PortfolioView() {
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const targetXRef = useRef(0);
  const currentXRef = useRef(0);

  const trailBoxRef = useRef<HTMLElement>(null);
  const lastTrailPos = useRef({ x: 0, y: 0 });
  const trailCounter = useRef(0);
  const [trails, setTrails] = useState<TrailItem[]>([]);

  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const indexListRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [hlStyle, setHlStyle] = useState<{
    top: number;
    height: number;
    opacity: number;
  }>({ top: 0, height: 0, opacity: 0 });

  const panelsSectionRef = useRef<HTMLElement>(null);
  const panelsInView = useInView(panelsSectionRef, { amount: 0.3 });
  const [activePanel, setActivePanel] = useState(0);
  const [panelPaused, setPanelPaused] = useState(false);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: tlScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const [activePhase, setActivePhase] = useState(0);
  const [playheadWeek, setPlayheadWeek] = useState(1);
  const [playheadPct, setPlayheadPct] = useState(4);
  const manualPhaseUntil = useRef(0);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ctaHover, setCtaHover] = useState(false);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const handleCopy = (key: string, value: string, label: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setToastMsg(`${label} copied — ${value}`);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    setTimeout(() => setToastMsg(null), 2600);
  };

  useEffect(() => {
    const onScroll = () => {
      if (!heroRef.current) return;
      setPastHero(heroRef.current.getBoundingClientRect().bottom < 90);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      targetXRef.current = e.clientX / window.innerWidth - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    let raf = 0;
    const loop = () => {
      currentXRef.current += (targetXRef.current - currentXRef.current) * 0.06;
      if (parallaxRef.current && window.innerWidth > 900) {
        parallaxRef.current.style.transform = `translate3d(${
          currentXRef.current * 14
        }px, 0, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!panelsInView || panelPaused) return;
    const id = window.setInterval(() => {
      if (window.innerWidth > 900) {
        setActivePanel((prev) => (prev + 1) % CAPABILITIES.length);
      }
    }, 4200);
    return () => clearInterval(id);
  }, [panelsInView, panelPaused]);

  useEffect(() => {
    return tlScroll.on("change", (v) => {
      const wk = Math.min(12, Math.max(1, Math.floor(1 + v * 11.99)));
      setPlayheadWeek(wk);
      setPlayheadPct(4 + v * 92);
      if (performance.now() > manualPhaseUntil.current) {
        const idx = PROCESS_PHASES.findIndex((p) => wk <= p.wEnd);
        setActivePhase(idx < 0 ? PROCESS_PHASES.length - 1 : idx);
      }
    });
  }, [tlScroll]);

  useEffect(() => {
    setHoveredIdx(null);
    setHlStyle((s) => ({ ...s, opacity: 0 }));
  }, [activeFilter]);

  const handleTrailMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !trailBoxRef.current) return;
    const rect = trailBoxRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const dist = Math.hypot(
      x - lastTrailPos.current.x,
      y - lastTrailPos.current.y
    );
    if (dist < 110) return;
    lastTrailPos.current = { x, y };

    const count = trailCounter.current++;
    const proj = PROJECTS[count % PROJECTS.length];
    const uid = Date.now() + count;
    const rotate = Math.round(Math.random() * 16 - 8);

    setTrails((prev) => [
      ...prev.slice(-7),
      {
        uid,
        x,
        y,
        rotate,
        logo: proj.logo,
        logoBg: proj.logoBg,
        logoPadding: proj.logoPadding,
        name: proj.name,
      },
    ]);

    setTimeout(() => {
      setTrails((prev) => prev.filter((item) => item.uid !== uid));
    }, 1150);
  };

  const handleRowEnter = (idx: number) => {
    setHoveredIdx(idx);
    const rowEl = rowRefs.current[idx];
    if (rowEl) {
      setHlStyle({
        top: rowEl.offsetTop,
        height: rowEl.offsetHeight,
        opacity: 1,
      });
    }
  };

  const handleIndexLeave = () => {
    setHoveredIdx(null);
    setHlStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className="relative min-h-screen bg-[#f4f2ee] text-[#0e0e0e]">
      {/* Copy Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
            className="font-mono-ed fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#0e0e0e] px-5 py-3 text-xs font-medium text-white shadow-xl"
          >
            <Check className="h-3.5 w-3.5 text-[#ff4d1f]" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll-triggered Floating Sticky Header */}
      <header
        className={`fixed left-0 right-0 top-0 z-40 border-b border-[#0e0e0e]/10 bg-[#f4f2ee]/95 backdrop-blur-md transition-transform duration-500 ${
          pastHero ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[#0e0e0e]"
          >
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="h-8 w-8 rounded-full border border-[#0e0e0e]/15 object-cover"
            />
            <span>KOUSHIK NIR</span>
          </a>

          <nav className="font-mono-ed hidden items-center gap-7 text-xs uppercase tracking-wider text-[#6e6a63] md:flex">
            <a href="#work" className="transition hover:text-[#0e0e0e]">
              Work
            </a>
            <a href="#capabilities" className="transition hover:text-[#0e0e0e]">
              Capabilities
            </a>
            <a href="#resume" className="transition hover:text-[#0e0e0e]">
              Résumé
            </a>
            <a href="#process" className="transition hover:text-[#0e0e0e]">
              Process
            </a>
            <a href="#faq" className="transition hover:text-[#0e0e0e]">
              FAQ
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ff4d1f] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0e0e0e]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* ================================================================== */}
      {/* 1. HERO SECTION                                                    */}
      {/* ================================================================== */}
      <section
        ref={heroRef}
        aria-label="Introduction"
        className="relative flex min-h-[94vh] flex-col justify-between p-3 sm:p-5"
      >
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[22px] border border-[#0e0e0e]/12 bg-[#ece9e3] p-5 sm:p-8 lg:p-10">
          {/* Top Utility Row */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={PROFILE.avatar}
                alt={PROFILE.name}
                className="h-10 w-10 rounded-full border border-[#0e0e0e]/15 object-cover"
              />
              <div className="leading-tight">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0e0e0e]">
                  {PROFILE.name}
                </div>
                <div className="font-mono-ed text-[11px] text-[#6e6a63]">
                  {PROFILE.handle} · Web3 Ops
                </div>
              </div>
            </div>

            <nav className="font-mono-ed hidden items-center gap-6 text-xs uppercase tracking-wider text-[#2a2927] md:flex">
              <a href="#work" className="transition hover:text-[#ff4d1f]">
                Work
              </a>
              <a
                href="#capabilities"
                className="transition hover:text-[#ff4d1f]"
              >
                Capabilities
              </a>
              <a href="#resume" className="transition hover:text-[#ff4d1f]">
                Résumé
              </a>
              <a href="#contact" className="transition hover:text-[#ff4d1f]">
                Contact
              </a>
            </nav>

            <div className="flex items-center gap-2 rounded-full border border-[#0e0e0e]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#0e0e0e]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d1f] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff4d1f]" />
              </span>
              <span className="hidden sm:inline">{PROFILE.availability}</span>
              <span className="sm:hidden">Available</span>
            </div>
          </div>

          {/* Center Giant Condensed Name + Right Editorial Profile Card */}
          <div className="my-10 grid grid-cols-1 items-end gap-8 lg:my-0 lg:grid-cols-12">
            {/* Left: Giant Display Title "KOUSHIK NIR." */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE_EXPO }}
                className="font-mono-ed mb-2 text-xs text-[#6e6a63]"
              >
                &lt;h1&gt;
              </motion.div>

              <div ref={parallaxRef} className="will-change-transform">
                <h1
                  aria-label="Koushik Nir"
                  className="font-display flex flex-wrap text-[18vw] font-black uppercase leading-[0.84] tracking-[-0.02em] text-[#0e0e0e] sm:text-[14vw] lg:text-[11.2vw]"
                >
                  {PROFILE.displayName.split("").map((char, i) => (
                    <span
                      key={i}
                      className={`inline-block overflow-hidden ${
                        char === " " ? "w-[0.26em]" : ""
                      }`}
                    >
                      <motion.span
                        initial={{ y: "108%" }}
                        animate={{ y: "0%" }}
                        transition={{
                          duration: 0.85,
                          delay: 0.06 + i * 0.045,
                          ease: EASE_EXPO,
                        }}
                        className="inline-block"
                      >
                        {char === " " ? "\u00A0" : char}
                      </motion.span>
                    </span>
                  ))}
                  <span className="inline-block overflow-hidden">
                    <motion.span
                      initial={{ y: "108%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.85,
                        delay: 0.6,
                        ease: EASE_EXPO,
                      }}
                      className="inline-block text-[#ff4d1f]"
                    >
                      .
                    </motion.span>
                  </span>
                </h1>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.5 }}
                  className="font-mono-ed text-xs uppercase tracking-widest text-[#2a2927]"
                >
                  {PROFILE.title}
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.5 }}
                  className="font-mono-ed text-xs text-[#6e6a63]"
                >
                  &lt;/h1&gt;
                </motion.div>
              </div>
            </div>

            {/* Right: Editorial Profile Panel with User Picture */}
            <motion.aside
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: EASE_EXPO }}
              className="rounded-2xl border border-[#0e0e0e]/12 bg-white p-6 shadow-sm lg:col-span-4"
            >
              <div className="flex items-center gap-4 border-b border-[#0e0e0e]/10 pb-4">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-[#0e0e0e]/15 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-base font-bold text-[#0e0e0e]">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-ed text-xs text-[#6e6a63]">
                    {PROFILE.handle}
                  </div>
                  <span className="font-mono-ed mt-1.5 inline-block rounded-full bg-[#d3e8d6] px-2.5 py-0.5 text-[11px] font-semibold text-[#0e0e0e]">
                    {PROFILE.experience} Experience
                  </span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#2a2927]">
                Dedicated{" "}
                <strong className="font-semibold text-[#0e0e0e]">
                  Web3 Community Moderator & Manager
                </strong>{" "}
                building safe, active blockchain communities across Discord,
                Telegram, and X.
              </p>

              {/* Languages quick chips */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {LANGUAGES.map((lang) => (
                  <span
                    key={lang.name}
                    className="font-mono-ed rounded-md border border-[#0e0e0e]/10 bg-[#f4f2ee] px-2 py-0.5 text-[10px] font-medium text-[#2a2927]"
                  >
                    {lang.name}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href="#work"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#ff4d1f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0e0e0e]"
                >
                  View Track Record
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#resume"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#0e0e0e]/15 bg-[#f4f2ee] px-4 py-2.5 text-xs font-semibold text-[#0e0e0e] transition hover:border-[#0e0e0e]"
                >
                  Résumé
                </a>
              </div>
            </motion.aside>
          </div>

          {/* Hero Footer Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0e0e0e]/10 pt-4 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={PROFILE.contacts.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-ed inline-flex items-center gap-1.5 rounded-full border border-[#0e0e0e]/12 bg-white px-3 py-1 text-[11px] text-[#0e0e0e] transition hover:bg-[#0e0e0e] hover:text-white"
              >
                <XIcon className="h-3 w-3" />
                {PROFILE.contacts.x}
              </a>
              <button
                type="button"
                onClick={() =>
                  handleCopy("h-dc", PROFILE.contacts.discord, "Discord")
                }
                className="font-mono-ed inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0e0e0e]/12 bg-white px-3 py-1 text-[11px] text-[#0e0e0e] transition hover:bg-[#0e0e0e] hover:text-white"
              >
                <DiscordIcon className="h-3 w-3" />
                {PROFILE.contacts.discord}
                {copiedKey === "h-dc" ? (
                  <Check className="h-3 w-3 text-[#ff4d1f]" />
                ) : (
                  <Copy className="h-2.5 w-2.5 opacity-50" />
                )}
              </button>
              <a
                href={PROFILE.contacts.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono-ed inline-flex items-center gap-1.5 rounded-full border border-[#0e0e0e]/12 bg-white px-3 py-1 text-[11px] text-[#0e0e0e] transition hover:bg-[#0e0e0e] hover:text-white"
              >
                <TelegramIcon className="h-3 w-3" />
                {PROFILE.contacts.telegram}
              </a>
            </div>

            <div className="font-mono-ed text-[11px] uppercase tracking-widest text-[#6e6a63]">
              Scroll to explore ↓
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. INTRO STATEMENT + INTERACTIVE LOGO TRAIL                        */}
      {/* ================================================================== */}
      <section
        ref={trailBoxRef}
        onPointerMove={handleTrailMove}
        className="relative overflow-hidden border-y border-[#0e0e0e]/10 bg-[#f4f2ee] px-4 py-24 sm:px-8 sm:py-36"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence>
            {trails.map((item) => (
              <motion.div
                key={item.uid}
                initial={{
                  opacity: 0,
                  scale: 0.6,
                  x: item.x - 42,
                  y: item.y - 42,
                  rotate: item.rotate,
                }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  scale: [0.6, 1, 1, 0.85],
                  y: [item.y - 42, item.y - 42, item.y - 42, item.y - 2],
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 1.1,
                  times: [0, 0.25, 0.55, 1],
                  ease: EASE_EXPO,
                }}
                className="absolute left-0 top-0 flex h-[84px] w-[84px] items-center justify-center rounded-2xl border border-[#0e0e0e]/15 bg-white p-2 shadow-lg"
              >
                <div
                  className={`flex h-full w-full items-center justify-center overflow-hidden rounded-xl ${
                    item.logoBg
                  } ${item.logoPadding || ""}`}
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="h-full w-full object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="font-mono-ed mb-6 inline-flex items-center gap-2 rounded-full border border-[#0e0e0e]/12 bg-white px-3.5 py-1 text-[11px] uppercase tracking-widest text-[#6e6a63]">
            <Sparkles className="h-3 w-3 text-[#ff4d1f]" />
            Move cursor here to reveal ecosystem logos
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, ease: EASE_EXPO }}
            className="text-3xl font-semibold leading-[1.15] tracking-tight text-[#0e0e0e] sm:text-5xl lg:text-[58px]"
          >
            A Web3 community is the{" "}
            <span className="font-serif-ed italic font-normal text-[#ff4d1f]">
              first meeting
            </span>{" "}
            with most of your holders. I make sure it goes well.
          </motion.h2>
        </div>
      </section>

      {/* REAL LOGO MARQUEE STRIP */}
      <section className="border-b border-[#0e0e0e]/10 bg-white py-5">
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-3 pr-3">
            {[...PROJECTS, ...PROJECTS].map((project, idx) => (
              <a
                key={`${project.id}-${idx}`}
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center gap-3 rounded-full border border-[#0e0e0e]/10 bg-[#f4f2ee] py-1.5 pl-2 pr-4 transition hover:border-[#0e0e0e]"
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#0e0e0e]/10 ${
                    project.logoBg
                  } ${project.logoPadding || ""}`}
                >
                  <img
                    src={project.logo}
                    alt={project.name}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span className="text-xs font-semibold text-[#0e0e0e]">
                  {project.name}
                </span>
                <span className="font-mono-ed text-[10px] text-[#6e6a63]">
                  · {project.role}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 3. FEATURED STACKING CARDS + FULL PROJECT INDEX                    */}
      {/* ================================================================== */}
      <section
        id="work"
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-ed mb-2 text-xs uppercase tracking-widest text-[#ff4d1f]">
              01 / Selected Track Record
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[#0e0e0e] sm:text-6xl">
              Selected work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6e6a63]">
            Highlights from 3–4 years moderating, managing, and representing
            Web3 teams — followed by the complete interactive project index.
          </p>
        </div>

        {/* Sticky Stacking Featured Project Cards */}
        <div className="relative mb-24">
          {featuredProjects.map((project, index) => (
            <StackingProjectCard
              key={project.id}
              project={project}
              index={index}
              total={featuredProjects.length}
            />
          ))}
        </div>

        {/* Complete Project Directory with Sliding Highlight Bar */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono-ed text-xs uppercase tracking-widest text-[#6e6a63]">
                Complete Directory
              </div>
              <h3 className="mt-1 text-2xl font-bold tracking-tight text-[#0e0e0e] sm:text-3xl">
                Projects & Roles
              </h3>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { label: "All", value: "All" },
                  { label: "Moderator", value: "Moderator" },
                  { label: "Community Manager", value: "Community Manager" },
                  { label: "Ambassador", value: "Ambassador" },
                  { label: "Team Member", value: "Team Member" },
                ] as { label: string; value: FilterTab }[]
              ).map((tab) => {
                const active = activeFilter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActiveFilter(tab.value)}
                    className={`font-mono-ed cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-[#0e0e0e] bg-[#0e0e0e] text-white"
                        : "border-[#0e0e0e]/15 bg-white text-[#2a2927] hover:border-[#0e0e0e]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={indexListRef}
            onPointerLeave={handleIndexLeave}
            className="relative overflow-hidden rounded-2xl border border-[#0e0e0e]/12 bg-white"
          >
            {/* Animated Sliding Highlight Bar */}
            <motion.div
              aria-hidden="true"
              animate={{
                y: hlStyle.top,
                height: hlStyle.height,
                opacity: hlStyle.opacity,
              }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="pointer-events-none absolute left-0 right-0 top-0 z-0 bg-[#0e0e0e]"
            />

            {filteredProjects.map((project, idx) => {
              const isAct = hoveredIdx === idx;
              return (
                <a
                  key={project.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onPointerEnter={() => handleRowEnter(idx)}
                  className={`relative z-10 grid grid-cols-12 items-center gap-3 border-b border-[#0e0e0e]/10 px-4 py-4 transition-colors duration-200 last:border-b-0 sm:px-6 sm:py-5 ${
                    isAct ? "text-white" : "text-[#0e0e0e]"
                  }`}
                >
                  <div
                    className={`font-mono-ed col-span-2 text-xs sm:col-span-1 ${
                      isAct ? "text-white/60" : "text-[#6e6a63]"
                    }`}
                  >
                    {project.num}
                  </div>

                  <div className="col-span-6 flex items-center gap-3.5 sm:col-span-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border ${
                        isAct ? "border-white/25" : "border-[#0e0e0e]/12"
                      } ${project.logoBg} ${project.logoPadding || ""}`}
                    >
                      <img
                        src={project.logo}
                        alt={`${project.name} logo`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <span className="text-base font-bold tracking-tight sm:text-lg">
                      {project.name}
                    </span>
                  </div>

                  <div
                    className={`hidden text-sm sm:col-span-3 sm:block ${
                      isAct ? "text-white/75" : "text-[#6e6a63]"
                    }`}
                  >
                    {project.sector}
                  </div>

                  <div className="col-span-3 flex justify-end sm:col-span-3 sm:justify-start">
                    <span
                      className={`font-mono-ed rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        isAct
                          ? "bg-[#ff4d1f] text-white"
                          : "bg-[#ece9e3] text-[#0e0e0e]"
                      }`}
                    >
                      {project.role}
                    </span>
                  </div>

                  <div className="col-span-1 flex justify-end">
                    <ExternalLink
                      className={`h-4 w-4 transition-transform ${
                        isAct
                          ? "translate-x-0.5 -translate-y-0.5 text-white"
                          : "text-[#6e6a63]"
                      }`}
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 4. EXPANDING CAPABILITY PANELS                                     */}
      {/* ================================================================== */}
      <section
        id="capabilities"
        ref={panelsSectionRef}
        className="border-y border-[#0e0e0e]/10 bg-[#ece9e3] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono-ed mb-2 text-xs uppercase tracking-widest text-[#ff4d1f]">
                02 / Capabilities
              </div>
              <h2 className="text-4xl font-bold tracking-tight text-[#0e0e0e] sm:text-6xl">
                Four things I do{" "}
                <span className="font-serif-ed italic font-normal">well</span>
              </h2>
            </div>
            <p className="font-mono-ed text-xs uppercase tracking-wider text-[#6e6a63]">
              Hover or tap any panel to expand
            </p>
          </div>

          <div
            onPointerLeave={() => setPanelPaused(false)}
            className="flex flex-col gap-3 lg:h-[420px] lg:flex-row"
          >
            {CAPABILITIES.map((cap, idx) => {
              const isOn = activePanel === idx;
              return (
                <div
                  key={cap.num}
                  role="button"
                  tabIndex={0}
                  onPointerEnter={() => {
                    setPanelPaused(true);
                    setActivePanel(idx);
                  }}
                  onClick={() => {
                    setPanelPaused(true);
                    setActivePanel(idx);
                  }}
                  onFocus={() => setActivePanel(idx)}
                  style={{
                    backgroundColor: isOn ? cap.tint : "#ffffff",
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border border-[#0e0e0e]/12 p-6 transition-all duration-700 ${
                    isOn ? "lg:flex-[2.6]" : "lg:flex-1"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-ed text-xs font-semibold text-[#0e0e0e]">
                      {cap.num}
                    </span>
                    <span
                      className={`font-mono-ed rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                        isOn
                          ? "bg-[#0e0e0e] text-white"
                          : "bg-[#ece9e3] text-[#6e6a63]"
                      }`}
                    >
                      {cap.short}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-2xl font-bold tracking-tight text-[#0e0e0e] sm:text-3xl">
                      {cap.title}
                    </h3>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isOn
                          ? "mt-4 max-h-64 opacity-100"
                          : "max-h-0 opacity-0 lg:mt-0"
                      }`}
                    >
                      <p className="max-w-lg text-sm leading-relaxed text-[#2a2927]">
                        {cap.description}
                      </p>
                      <ul className="mt-4 space-y-1.5">
                        {cap.points.map((pt) => (
                          <li
                            key={pt}
                            className="font-mono-ed flex items-center gap-2 text-xs text-[#0e0e0e]"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-[#ff4d1f]" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. MY RÉSUMÉ — CORE SKILLS, LANGUAGES, TOOLS & PROFILE (#resume)   */}
      {/* ================================================================== */}
      <section
        id="resume"
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="font-mono-ed mb-2 text-xs uppercase tracking-widest text-[#ff4d1f]">
              03 / Profile &amp; Skills
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[#0e0e0e] sm:text-6xl">
              My{" "}
              <span className="font-serif-ed italic font-normal">résumé</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6e6a63]">
            Core moderation skills, spoken languages, platforms, and career
            focus — everything a Web3 team needs at a glance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Column: Portrait + Summary + Objective */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_EXPO }}
            className="flex flex-col justify-between gap-5 rounded-[20px] border border-[#0e0e0e]/12 bg-white p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="h-24 w-24 rounded-2xl border border-[#0e0e0e]/15 object-cover"
                />
                <div>
                  <span className="font-mono-ed rounded-full bg-[#ff4d1f] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {PROFILE.experience}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#0e0e0e]">
                    {PROFILE.name}
                  </h3>
                  <p className="font-mono-ed text-xs text-[#6e6a63]">
                    {PROFILE.title}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#0e0e0e]/10 pt-5">
                <div className="font-mono-ed text-[11px] font-semibold uppercase tracking-widest text-[#6e6a63]">
                  Professional Summary
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#2a2927]">
                  {PROFILE.summary}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0e0e0e]/10 bg-[#f1e2c9] p-5">
              <div className="font-mono-ed flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-[#0e0e0e]">
                <Target className="h-3.5 w-3.5 text-[#ff4d1f]" />
                Career Objective
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#2a2927]">
                {PROFILE.objective}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Core Skills + Languages + Platforms & Tools */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            {/* Core Skills */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.08, ease: EASE_EXPO }}
              className="rounded-[20px] border border-[#0e0e0e]/12 bg-white p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#0e0e0e]/10 pb-3.5">
                <span className="font-mono-ed text-xs font-semibold uppercase tracking-widest text-[#0e0e0e]">
                  Core Skills
                </span>
                <span className="font-mono-ed text-[11px] text-[#6e6a63]">
                  Web3 Operations
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 rounded-xl border border-[#0e0e0e]/10 bg-[#f4f2ee] px-3.5 py-2.5 text-xs font-semibold text-[#0e0e0e] transition hover:border-[#0e0e0e] hover:bg-[#0e0e0e] hover:text-white"
                  >
                    <span className="h-2 w-2 shrink-0 bg-[#ff4d1f]" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages + Platforms & Tools */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.14, ease: EASE_EXPO }}
                className="rounded-[20px] border border-[#0e0e0e]/12 bg-[#d3e8d6] p-6"
              >
                <div className="font-mono-ed flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0e0e0e]">
                  <Globe className="h-4 w-4 text-[#0e0e0e]" />
                  Languages
                </div>

                <div className="mt-4 space-y-2.5">
                  {LANGUAGES.map((lang) => (
                    <div
                      key={lang.name}
                      className="flex items-center justify-between rounded-xl border border-[#0e0e0e]/10 bg-white px-3.5 py-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 bg-[#ff4d1f]" />
                        <span className="text-sm font-bold text-[#0e0e0e]">
                          {lang.name}
                        </span>
                      </div>
                      <span className="font-mono-ed rounded-full bg-[#ece9e3] px-2.5 py-0.5 text-[10px] font-medium text-[#2a2927]">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Platforms & Tools */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.18, ease: EASE_EXPO }}
                className="rounded-[20px] border border-[#0e0e0e]/12 bg-[#cfe3f2] p-6"
              >
                <div className="font-mono-ed flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#0e0e0e]">
                  <Wrench className="h-4 w-4 text-[#0e0e0e]" />
                  Platforms &amp; Tools
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {PLATFORMS_TOOLS.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono-ed rounded-xl border border-[#0e0e0e]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#0e0e0e]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="mt-5 text-xs leading-relaxed text-[#2a2927]">
                  Experienced with community automation, role-gating, ticket
                  systems, documentation wikis, and campaign graphics.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 6. SCROLL-SCRUBBED PLAYHEAD TIMELINE                               */}
      {/* ================================================================== */}
      <section
        id="process"
        className="border-t border-[#0e0e0e]/10 bg-[#ece9e3] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12">
            <div className="font-mono-ed mb-2 text-xs uppercase tracking-widest text-[#ff4d1f]">
              04 / Operating Playbook
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[#0e0e0e] sm:text-6xl">
              Day one to{" "}
              <span className="font-serif-ed italic font-normal">
                full launch
              </span>
            </h2>
          </div>

          <div
            ref={timelineRef}
            className="rounded-[20px] border border-[#0e0e0e]/12 bg-white p-6 sm:p-10"
          >
            <div className="relative mb-8 border-b border-[#0e0e0e]/10 pb-6">
              <div className="font-mono-ed mb-3 flex justify-between text-[11px] uppercase tracking-wider text-[#6e6a63]">
                <span>W1</span>
                <span>W4</span>
                <span>W8</span>
                <span>W12+</span>
              </div>
              <div className="relative h-2 w-full rounded-full bg-[#ece9e3]">
                <div
                  style={{ width: `${playheadPct}%` }}
                  className="h-full rounded-full bg-[#0e0e0e] transition-[width] duration-150"
                />
                <div
                  style={{ left: `${playheadPct}%` }}
                  className="font-mono-ed absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4d1f] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm transition-[left] duration-150"
                >
                  W{playheadWeek}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_PHASES.map((p, idx) => {
                const active = activePhase === idx;
                return (
                  <button
                    key={p.phase}
                    type="button"
                    onClick={() => {
                      manualPhaseUntil.current = performance.now() + 2500;
                      setActivePhase(idx);
                    }}
                    onPointerEnter={() => {
                      if (window.innerWidth > 900) {
                        manualPhaseUntil.current = performance.now() + 2500;
                        setActivePhase(idx);
                      }
                    }}
                    className={`cursor-pointer rounded-2xl border p-5 text-left transition-all duration-300 ${
                      active
                        ? "border-[#0e0e0e] bg-[#0e0e0e] text-white"
                        : "border-[#0e0e0e]/10 bg-[#f4f2ee] text-[#0e0e0e] hover:border-[#0e0e0e]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-ed text-xs font-semibold ${
                          active ? "text-[#ff4d1f]" : "text-[#6e6a63]"
                        }`}
                      >
                        {p.phase}
                      </span>
                      <span
                        className={`font-mono-ed rounded-full px-2.5 py-0.5 text-[10px] ${
                          active
                            ? "bg-white/15 text-white"
                            : "bg-white text-[#0e0e0e]"
                        }`}
                      >
                        {p.weeks}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold tracking-tight">
                      {p.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        active ? "text-white/75" : "text-[#6e6a63]"
                      }`}
                    >
                      {p.summary}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. BENTO COUNT-UP METRICS                                          */}
      {/* ================================================================== */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {[
            {
              target: 14,
              suffix: "+",
              label: "Web3 Projects Served",
              tint: "#cfe3f2",
            },
            {
              target: 4,
              suffix: " Yrs",
              label: "Hands-On Experience (3–4 Yrs)",
              tint: "#f1e2c9",
            },
            {
              target: 4,
              suffix: " Langs",
              label: "Bangla · English · Hindi · Urdu",
              tint: "#d3e8d6",
            },
            {
              target: 100,
              suffix: "%",
              label: "Dedicated & Scam-Free Focus",
              tint: "#f6d2c2",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.08,
                ease: EASE_EXPO,
              }}
              style={{ backgroundColor: item.tint }}
              className="rounded-[20px] border border-[#0e0e0e]/12 p-6 sm:p-8"
            >
              <div className="font-display text-5xl font-black tracking-tight text-[#0e0e0e] sm:text-7xl">
                <CountUpNumber target={item.target} suffix={item.suffix} />
              </div>
              <div className="font-mono-ed mt-3 text-xs uppercase tracking-wider text-[#2a2927]">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8. EDITORIAL FAQ ACCORDION                                         */}
      {/* ================================================================== */}
      <section
        id="faq"
        className="border-t border-[#0e0e0e]/10 bg-[#ece9e3] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="font-mono-ed mb-2 text-xs uppercase tracking-widest text-[#ff4d1f]">
              05 / FAQ
            </div>
            <h2 className="text-4xl font-bold tracking-tight text-[#0e0e0e] sm:text-5xl">
              Questions,{" "}
              <span className="font-serif-ed italic font-normal">answered</span>
            </h2>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#0e0e0e]/12 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-semibold text-[#0e0e0e] sm:text-lg">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0e0e0e]/15 transition-transform duration-300 ${
                        isOpen
                          ? "rotate-45 bg-[#0e0e0e] text-white"
                          : "bg-[#f4f2ee] text-[#0e0e0e]"
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#0e0e0e]/8 px-6 pb-6 pt-4 text-sm leading-relaxed text-[#6e6a63] sm:text-base">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 9. CLOSING CONTACT SECTION                                         */}
      {/* ================================================================== */}
      <section
        id="contact"
        className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div className="rounded-[24px] border border-[#0e0e0e]/15 bg-[#0e0e0e] p-8 text-white sm:p-14">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="font-mono-ed mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[11px] uppercase tracking-widest text-white">
                <motion.span
                  animate={{
                    scale: ctaHover ? 1.35 : 1,
                    rotate: ctaHover ? 12 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 360, damping: 18 }}
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[#ff4d1f]"
                />
                {ctaHover ? "Ready when you are!" : "Open for new Web3 teams"}
              </div>

              <h2 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl">
                Your next Web3 community starts with one{" "}
                <span className="font-serif-ed italic font-normal text-[#ff4d1f]">
                  short message.
                </span>
              </h2>
            </div>

            <div>
              <a
                href={`mailto:${PROFILE.contacts.email}`}
                onPointerEnter={() => setCtaHover(true)}
                onPointerLeave={() => setCtaHover(false)}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#ff4d1f] px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0e0e0e]"
              >
                <Mail className="h-4 w-4" />
                Send an Email
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* 4 Direct Contact Cards */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#171717] p-5 transition hover:border-[#ff4d1f]">
              <div className="flex items-center justify-between">
                <span className="font-mono-ed text-[11px] uppercase tracking-wider text-white/50">
                  Email
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("c-mail", PROFILE.contacts.email, "Email")
                  }
                  className="cursor-pointer rounded-full bg-white/10 p-2 text-white transition hover:bg-[#ff4d1f]"
                  aria-label="Copy Email"
                >
                  {copiedKey === "c-mail" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <a
                href={`mailto:${PROFILE.contacts.email}`}
                className="mt-6 truncate text-sm font-semibold text-white hover:text-[#ff4d1f]"
              >
                {PROFILE.contacts.email}
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#171717] p-5 transition hover:border-[#ff4d1f]">
              <div className="flex items-center justify-between">
                <span className="font-mono-ed text-[11px] uppercase tracking-wider text-white/50">
                  X (Twitter)
                </span>
                <a
                  href={PROFILE.contacts.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-2 text-white transition hover:bg-[#ff4d1f]"
                  aria-label="Open X"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <a
                href={PROFILE.contacts.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ff4d1f]"
              >
                <XIcon className="h-3.5 w-3.5" />
                {PROFILE.contacts.x}
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#171717] p-5 transition hover:border-[#ff4d1f]">
              <div className="flex items-center justify-between">
                <span className="font-mono-ed text-[11px] uppercase tracking-wider text-white/50">
                  Discord
                </span>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("c-dc", PROFILE.contacts.discord, "Discord")
                  }
                  className="cursor-pointer rounded-full bg-white/10 p-2 text-white transition hover:bg-[#ff4d1f]"
                  aria-label="Copy Discord"
                >
                  {copiedKey === "c-dc" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopy("c-dc", PROFILE.contacts.discord, "Discord")
                }
                className="mt-6 inline-flex cursor-pointer items-center gap-2 text-left text-sm font-semibold text-white hover:text-[#ff4d1f]"
              >
                <DiscordIcon className="h-4 w-4" />
                {PROFILE.contacts.discord}
              </button>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#171717] p-5 transition hover:border-[#ff4d1f]">
              <div className="flex items-center justify-between">
                <span className="font-mono-ed text-[11px] uppercase tracking-wider text-white/50">
                  Telegram
                </span>
                <a
                  href={PROFILE.contacts.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 p-2 text-white transition hover:bg-[#ff4d1f]"
                  aria-label="Open Telegram"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <a
                href={PROFILE.contacts.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#ff4d1f]"
              >
                <TelegramIcon className="h-4 w-4" />
                {PROFILE.contacts.telegram}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#0e0e0e]/10 py-8">
        <div className="font-mono-ed mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-4 text-xs text-[#6e6a63] sm:flex-row sm:px-8">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} ({PROFILE.handle}) ·
            Web3 Community Moderator &amp; Manager
          </div>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.contacts.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#0e0e0e]"
            >
              X
            </a>
            <a
              href={PROFILE.contacts.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#0e0e0e]"
            >
              Telegram
            </a>
            <a
              href={`mailto:${PROFILE.contacts.email}`}
              className="transition hover:text-[#0e0e0e]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

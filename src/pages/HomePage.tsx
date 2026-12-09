import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartPulse, Sprout, BookOpen, Scale, Coins, ArrowRight, ArrowLeft,
  ChevronRight, ChevronDown, Quote, MapPin, Sparkles, X, Sun, Users, Award, Play,
} from "lucide-react";
import Logo from "../components/Logo";
import { Reveal, SectionHeading, CountUp, Marquee } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { STATS } from "../data/content";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";

interface Props {
  variant: Variant;
  onNavigate: (p: PageKey) => void;
}

const PILLAR_ICONS = [HeartPulse, Sprout, BookOpen, Scale, Coins];

export default function HomePage({ variant, onNavigate }: Props) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots, slides, programs, testimonials, videos } = useSiteMedia();

  /* ---------- auto-slide hero carousel ---------- */
  const [heroSlide, setHeroSlide] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setHeroSlide((s) => (s + 1) % slides.length), 5000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  /* ---------- auto-scroll Home -> About teaser ---------- */
  const [autoCount, setAutoCount] = useState(7);
  const [autoCancelled, setAutoCancelled] = useState(false);
  const scrolledRef = useRef(false);
  useEffect(() => {
    const onUserScroll = () => {
      if (window.scrollY > 120) {
        setAutoCancelled(true);
        scrolledRef.current = true;
      }
    };
    window.addEventListener("scroll", onUserScroll, { passive: true });
    return () => window.removeEventListener("scroll", onUserScroll);
  }, []);
  useEffect(() => {
    if (autoCancelled) return;
    if (autoCount <= 0) {
      document.getElementById("home-about")?.scrollIntoView({ behavior: "smooth" });
      setAutoCancelled(true);
      return;
    }
    const id = window.setTimeout(() => setAutoCount((c) => c - 1), 1000);
    return () => window.clearTimeout(id);
  }, [autoCount, autoCancelled]);

  /* ---------- testimonial carousel ---------- */
  const [quote, setQuote] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setQuote((q) => (q + 1) % testimonials.length), 6000);
    return () => window.clearInterval(id);
  }, [testimonials.length]);

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      {/* ================= HERO ================= */}
      {isA ? (
        /* ---------- VARIANT A HERO : banner recreation ---------- */
        <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF6E3] via-[#FFF9EF] to-white">
          {/* soft sun glow top-right like banner */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full bg-[#F6C453]/30 blur-[110px]" />
          <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-[#0A1F44]/5 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-6 pt-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pt-14">
            {/* left: emblem + name like banner */}
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center lg:justify-start"
              >
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 80, damping: 14 }}
                  className="animate-float-slow shrink-0 rounded-3xl bg-white p-4 shadow-2xl shadow-[#EAA200]/20 ring-1 ring-[#E9D9AE]"
                >
                  <Logo size={112} variant="mark" />
                </motion.div>
                <div>
                  <p className="text-[11px] font-black tracking-[0.4em] text-[#C77F00]">WELCOME TO</p>
                  <h1 className="font-display-serif mt-1 text-4xl font-black leading-[1.05] tracking-[0.04em] text-[#0A1F44] sm:text-5xl">
                    VEENA PALIWAL
                  </h1>
                  <div className="mt-2 flex items-center justify-center gap-3 lg:justify-start">
                    <span className="h-[3px] w-10 rounded-full bg-[#EAA200]" />
                    <p className="text-xl font-bold tracking-[0.5em] text-[#14306B] sm:text-2xl">FOUNDATION</p>
                    <span className="h-[3px] w-10 rounded-full bg-[#EAA200]" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mx-auto mt-6 inline-flex flex-col items-center rounded-2xl border border-[#EAA200]/40 bg-gradient-to-r from-[#EAA200]/10 via-[#FEF3D6] to-[#EAA200]/10 px-6 py-4 lg:mx-0"
              >
                <p className="text-lg font-black tracking-[0.14em] text-[#0A1F44] sm:text-2xl">
                  “TOGETHER FOR A <span className="text-[#C77F00]">BETTER TOMORROW</span>”
                </p>
                <p className="mt-1.5 text-[11px] font-bold tracking-[0.32em] text-[#0A1F44]/70">
                  SEVA <span className="text-[#EAA200]">●</span> EMPOWERMENT <span className="text-[#EAA200]">●</span> TRANSFORMATION
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-[#5A6B8A] lg:mx-0"
              >
                From sunrise classrooms to women-led enterprises — we walk beside rural families across
                health, education, environment, justice and livelihoods.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
              >
                <button
                  onClick={() => onNavigate("about")}
                  className="group flex items-center gap-2 rounded-md bg-[#0A1F44] px-7 py-3.5 text-sm font-black tracking-wide text-white shadow-xl shadow-[#0A1F44]/25 transition hover:bg-[#14306B]"
                >
                  DISCOVER OUR STORY <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="rounded-md border-2 border-[#0A1F44]/20 px-7 py-3 text-sm font-black tracking-wide text-[#0A1F44] transition hover:border-[#0A1F44] hover:bg-[#0A1F44] hover:text-white"
                >
                  CONTACT US
                </button>
              </motion.div>

              {/* mini trust row */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-bold text-[#0A1F44]/60 lg:justify-start">
                <span className="flex items-center gap-1.5"><Users className="h-4 w-4 text-[#EAA200]" /> 60,000+ lives touched</span>
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-[#EAA200]" /> 240+ villages</span>
                <span className="flex items-center gap-1.5"><Award className="h-4 w-4 text-[#EAA200]" /> 5 service pillars</span>
              </div>
            </div>

            {/* right: layered slideshow card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#EAA200]/40 via-transparent to-[#0A1F44]/15 blur-xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-white shadow-2xl">
                <div className="relative aspect-[4/3.4]">
                  <AnimatePresence mode="sync">
                    {slides[heroSlide].image ? (
                      slides[heroSlide].mediaType === "video" ? (
                        <motion.video
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <motion.img
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          alt={slides[heroSlide].title}
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.9 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <motion.div
                        key={`bg-a-${heroSlide}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0A1F44] via-[#14306B] to-[#0A1F44]"
                      >
                        <div className="opacity-20">
                          <Logo size={140} variant="mark" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1F44]/85 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`h-${heroSlide}`}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                      >
                        <span className="rounded-full bg-[#EAA200] px-3 py-1 text-[10px] font-black tracking-[0.2em] text-[#0A1F44]">
                          {slides[heroSlide].accent.toUpperCase()}
                        </span>
                        <p className="font-display-serif mt-2 text-xl font-bold leading-snug">{slides[heroSlide].title}</p>
                      </motion.div>
                    </AnimatePresence>
                    <div className="mt-3 flex items-center gap-1.5">
                      {slides.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setHeroSlide(i)}
                          className={`h-1.5 rounded-full transition-all ${i === heroSlide ? "w-8 bg-[#EAA200]" : "w-3 bg-white/40 hover:bg-white/70"}`}
                          aria-label={`Slide ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* floating badge */}
              <div className="animate-float-slower absolute -left-4 top-6 rounded-2xl bg-white/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
                <p className="text-2xl font-black text-[#0A1F44]">10<span className="text-[#EAA200]">+</span></p>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#5A6B8A]">YEARS OF SEVA</p>
              </div>
            </motion.div>
          </div>

          {/* pillars wave strip — echoes the provided banner */}
          <div className="relative mt-10">
            <svg viewBox="0 0 1440 70" className="block w-full text-[#0A1F44]" preserveAspectRatio="none" style={{ height: 44 }}>
              <path d="M0,70 L0,34 C240,64 480,66 720,40 C960,14 1200,12 1440,38 L1440,70 Z" fill="currentColor" />
              <path d="M0,34 C240,64 480,66 720,40 C960,14 1200,12 1440,38" stroke="#EAA200" strokeWidth="4" fill="none" />
            </svg>
            <div className="bg-[#0A1F44] pb-8 pt-2 text-white">
              <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-6 sm:grid-cols-3 lg:grid-cols-5">
                {programs.map((p, i) => {
                  const Icon = PILLAR_ICONS[i];
                  return (
                    <button
                      key={p.id}
                      onClick={() => onNavigate("programs")}
                      className={`group flex flex-col items-center gap-2 px-3 text-center ${i !== 0 ? "lg:border-l lg:border-white/15" : ""}`}
                    >
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/5 transition group-hover:border-[#EAA200] group-hover:bg-[#EAA200]/15">
                        <Icon className="h-5 w-5 text-[#F6C453]" />
                      </span>
                      <span className="text-[12.5px] font-bold leading-tight text-white/85 group-hover:text-white">{p.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* ---------- VARIANT B HERO : modern playful ---------- */
        <section className="relative overflow-hidden bg-gradient-to-br from-[#FFF8E8] via-[#FFFDF6] to-[#E4F5EA] px-3 pt-5 sm:px-5">
          <div className="pointer-events-none absolute left-10 top-24 h-72 w-72 rounded-full bg-[#FFC93C]/25 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#FF7A29]/20 blur-[110px]" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-8 rounded-[2.5rem] border border-[#065F46]/10 bg-white/60 px-6 py-10 shadow-2xl shadow-[#065F46]/10 backdrop-blur-sm sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-14">
            {/* left copy */}
            <div>
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-[#065F46] px-4 py-1.5 text-[11px] font-black tracking-[0.2em] text-white">
                  <Sun className="h-3.5 w-3.5 text-[#FFC93C]" /> VEENA PALIWAL FOUNDATION
                </span>
                <span className="rounded-full border border-[#FF7A29]/30 bg-[#FFF0E3] px-4 py-1.5 text-[11px] font-black tracking-[0.2em] text-[#FF7A29]">
                  EST. OF HOPE
                </span>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display-sans mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-[#06382A] sm:text-5xl lg:text-[3.6rem]"
              >
                Together for a{" "}
                <span className="relative inline-block text-[#FF7A29]">
                  Better Tomorrow
                  <svg viewBox="0 0 220 12" className="absolute -bottom-1 left-0 w-full" preserveAspectRatio="none">
                    <path d="M2 9 C 60 2, 160 2, 218 8" stroke="#FFC93C" strokeWidth="5" strokeLinecap="round" fill="none" />
                  </svg>
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25 }}
                className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#4D6B5E]"
              >
                Seva · Empowerment · Transformation — health camps, green villages, joyful classrooms and
                women-led incomes, all growing together like one big family.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-7 flex flex-wrap gap-3"
              >
                <button
                  onClick={() => onNavigate("about")}
                  className="group flex items-center gap-2 rounded-full bg-[#065F46] px-7 py-3.5 text-sm font-black text-white shadow-xl shadow-[#065F46]/30 transition hover:bg-[#0A7A5B]"
                >
                  Explore Our Story <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1"><ArrowRight className="h-3.5 w-3.5" /></span>
                </button>
                <button
                  onClick={() => onNavigate("contact")}
                  className="rounded-full border-2 border-[#065F46]/20 px-7 py-3 text-sm font-black text-[#06382A] transition hover:border-[#FF7A29] hover:text-[#FF7A29]"
                >
                  Contact Us
                </button>
              </motion.div>
              {/* avatar + rating row */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                {[testimonials[0].image, slides[1].image, testimonials[2].image, programs[4].image].filter(Boolean).length > 0 && (
                  <div className="flex -space-x-3">
                    {[testimonials[0].image, slides[1].image, testimonials[2].image, programs[4].image]
                      .filter(Boolean)
                      .map((src, i) => (
                        <img key={i} src={src} alt="" className="h-10 w-10 rounded-full border-[3px] border-white object-cover shadow" />
                      ))}
                  </div>
                )}
                <div className="text-xs font-bold text-[#4D6B5E]">
                  <p className="text-[#06382A]">Trusted by 240+ villages</p>
                  <p className="mt-0.5 tracking-wide text-[#FF7A29]">★★★★★ · Community loved</p>
                </div>
              </div>
            </div>

            {/* right collage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="absolute -left-6 -top-6 h-28 w-28 rounded-[2rem] bg-[#FFC93C]/40 blur-xl" />
              <div className="relative overflow-hidden rounded-[2.2rem] shadow-2xl">
                <div className="relative aspect-[4/4.1]">
                  <AnimatePresence mode="sync">
                    {slides[heroSlide].image ? (
                      slides[heroSlide].mediaType === "video" ? (
                        <motion.video
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          autoPlay
                          muted
                          loop
                          playsInline
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      ) : (
                        <motion.img
                          key={heroSlide}
                          src={slides[heroSlide].image}
                          alt=""
                          initial={{ opacity: 0, scale: 1.08 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.8 }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )
                    ) : (
                      <motion.div
                        key={`bg-b-${heroSlide}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#06382A] via-[#0A7A5B] to-[#065F46]"
                      >
                        <div className="rounded-3xl bg-white/10 p-5 backdrop-blur">
                          <Logo size={110} variant="mark" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06382A]/70 via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 rounded-3xl bg-white/90 p-4 backdrop-blur-md">
                    <AnimatePresence mode="wait">
                      <motion.div key={`b-${heroSlide}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                        <p className="text-[10px] font-black tracking-[0.25em] text-[#FF7A29]">{slides[heroSlide].eyebrow.toUpperCase()}</p>
                        <p className="mt-1 text-[15px] font-extrabold leading-snug text-[#06382A]">{slides[heroSlide].title}</p>
                      </motion.div>
                    </AnimatePresence>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex gap-1.5">
                        {slides.map((_, i) => (
                          <button key={i} onClick={() => setHeroSlide(i)} aria-label={`Slide ${i + 1}`}
                            className={`h-2 rounded-full transition-all ${i === heroSlide ? "w-8 bg-[#FF7A29]" : "w-2 bg-[#06382A]/20"}`} />
                        ))}
                      </div>
                      <div className="flex gap-1.5">
                        <button onClick={() => setHeroSlide((heroSlide + slides.length - 1) % slides.length)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#06382A] text-white" aria-label="Previous"><ArrowLeft className="h-4 w-4" /></button>
                        <button onClick={() => setHeroSlide((heroSlide + 1) % slides.length)} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF7A29] text-white" aria-label="Next"><ArrowRight className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="animate-float-slow absolute -right-3 top-8 rounded-2xl bg-[#06382A] px-4 py-3 text-white shadow-xl sm:-right-5">
                <p className="text-xl font-black text-[#FFC93C]">45K+</p>
                <p className="text-[10px] font-bold tracking-[0.2em] text-white/70">TREES PLANTED</p>
              </div>
              <div className="animate-float-slower absolute -left-3 bottom-16 rounded-2xl bg-white px-4 py-3 shadow-xl sm:-left-6">
                <p className="text-xl font-black text-[#FF7A29]">12K+</p>
                <p className="text-[10px] font-bold tracking-[0.2em] text-[#4D6B5E]">HAPPY LEARNERS</p>
              </div>
            </motion.div>
          </div>

          {/* B pillars as playful pills */}
          <div className="relative mx-auto -mt-2 flex max-w-6xl flex-wrap items-center justify-center gap-2.5 px-4 pb-8 pt-6">
            {programs.map((p, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <button
                  key={p.id}
                  onClick={() => onNavigate("programs")}
                  className="group flex items-center gap-2 rounded-full border border-[#065F46]/12 bg-white px-4 py-2.5 text-[12.5px] font-extrabold text-[#06382A] shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full text-white transition-transform group-hover:scale-110" style={{ background: p.colorA }}>
                    <Icon className="h-4 w-4" />
                  </span>
                  {p.title}
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* auto-scroll notice */}
      {!autoCancelled && (
        <div className="fixed bottom-24 left-1/2 z-[80] -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-center gap-3 rounded-full py-2 pl-4 pr-2 text-xs font-bold shadow-2xl backdrop-blur-md ${
              isA ? "bg-[#0A1F44]/95 text-white" : "bg-[#06382A]/95 text-white"
            }`}
          >
            <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black ${isA ? "bg-[#EAA200] text-[#0A1F44]" : "bg-[#FF7A29] text-white"}`}>
              {autoCount}
            </span>
            <span className="whitespace-nowrap">Auto-moving to About Us…</span>
            <button
              onClick={() => setAutoCancelled(true)}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 hover:bg-white/30"
              aria-label="Stay here"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>
      )}

      <Marquee
        variant={variant}
        items={["SEVA", "EMPOWERMENT", "TRANSFORMATION", "HEALTH", "EDUCATION", "ENVIRONMENT", "JUSTICE", "LIVELIHOODS"]}
      />

      {/* ================= ABOUT TEASER ================= */}
      <section id="home-about" className={`scroll-mt-28 ${isA ? "bg-white" : "bg-[#FFFDF6]"} py-16 sm:py-20`}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
          {/* images */}
          <Reveal className="relative">
            {isA ? (
              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-[#E9D9AE] shadow-2xl">
                  {slots.homeAboutMain ? (
                    <img src={slots.homeAboutMain} alt="Children walking to school" className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#FFF9EF] via-[#FEF3D6] to-[#FFF6E3] p-8 text-center">
                      <Logo size={120} variant="mark" />
                      <p className="mt-3 text-xs font-black tracking-[0.28em] text-[#0A1F44]/70">VEENA PALIWAL FOUNDATION</p>
                    </div>
                  )}
                </div>
                {slots.homeAboutSecondary && (
                  <div className="absolute -bottom-8 -right-3 w-52 overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:-right-6 sm:w-64">
                    <img src={slots.homeAboutSecondary} alt="Community" className="aspect-square w-full object-cover" />
                  </div>
                )}
                <div className="absolute -left-3 -top-6 rounded-2xl bg-[#0A1F44] px-5 py-4 text-white shadow-xl sm:-left-6">
                  <p className="font-display-serif text-3xl font-bold text-[#F6C453]">2016</p>
                  <p className="text-[10px] font-bold tracking-[0.25em] text-white/70">SERVING SINCE</p>
                </div>
              </div>
            ) : (
              <div className="relative grid grid-cols-2 gap-4">
                {slots.homeAboutMain ? (
                  <img src={slots.homeAboutMain} alt="" className="mt-8 aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl" />
                ) : (
                  <div className="mt-8 flex aspect-[3/4] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#E4F5EA] to-[#FFF8E8] p-6 shadow-xl">
                    <Logo size={90} variant="mark" />
                  </div>
                )}
                {slots.homeAboutSecondary ? (
                  <img src={slots.homeAboutSecondary} alt="" className="aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl" />
                ) : (
                  <div className="flex aspect-[3/4] w-full items-center justify-center rounded-[2rem] bg-gradient-to-br from-[#FFF8E8] to-[#FFF0E3] p-6 shadow-xl">
                    <Sparkles className="h-10 w-10 text-[#FF7A29]/60" />
                  </div>
                )}
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-[1.75rem] bg-white px-7 py-5 text-center shadow-2xl">
                  <Sparkles className="h-5 w-5 text-[#FF7A29]" />
                  <p className="mt-1 text-2xl font-black text-[#06382A]">10+ yrs</p>
                  <p className="text-[10px] font-black tracking-[0.25em] text-[#4D6B5E]">OF SEVA</p>
                </div>
              </div>
            )}
          </Reveal>

          {/* copy */}
          <div>
            <SectionHeading
              variant={variant}
              align="left"
              eyebrow="ABOUT US · OUR PROMISE"
              title={isA ? <>Rooted in <em className="text-[#C77F00]">Seva,</em> growing with love</> : <>Rooted in Seva, blooming everywhere 🌱</>}
              subtitle="Born from evening tuitions under a peepal tree, the Foundation now stands with thousands of families — because no dream should fade for lack of support."
            />
            <div className="mt-6 space-y-3.5">
              {[
                ["Our Mission", "Dignified health, joyful learning and self-reliant incomes for every rural household."],
                ["Our Vision", "Self-confident villages where daughters study, mothers earn and elders live with care."],
                ["Our Way", "Small consistent actions, village volunteers, and complete transparency in every rupee."],
              ].map(([h, p], i) => (
                <Reveal key={h} delay={i * 0.08}>
                  <div className={`flex gap-4 border p-4 ${isA ? "rounded-xl border-[#E9D9AE] bg-[#FFF9EF]" : "rounded-3xl border-[#065F46]/10 bg-white shadow-md"}`}>
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center font-black ${isA ? "rounded-lg bg-[#0A1F44] text-[#F6C453]" : "rounded-2xl text-white"}`} style={isA ? {} : { background: ["#065F46", "#FF7A29", "#E9A100"][i] }}>
                      {i + 1}
                    </span>
                    <div>
                      <p className={`text-sm font-black ${t.primaryText}`}>{h}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{p}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => onNavigate("about")} className={`group flex items-center gap-2 px-7 py-3.5 text-sm font-black shadow-xl transition hover:-translate-y-0.5 ${t.btnPrimary} ${isA ? "rounded-md" : "rounded-full"}`}>
                  READ FULL STORY <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button onClick={() => document.getElementById("home-work")?.scrollIntoView({ behavior: "smooth" })} className={`flex items-center gap-2 px-6 py-3 text-sm font-black ${isA ? "rounded-md" : "rounded-full"} border-2 ${t.btnGhost}`}>
                  SEE OUR WORK <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= STATS BAND ================= */}
      <section className={`relative overflow-hidden bg-gradient-to-r ${t.gradientCta} py-12 text-white`}>
        <div className="absolute inset-0 dot-grid-light opacity-25" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.07} className="text-center">
              <p className={`text-4xl font-black sm:text-5xl ${isA ? "font-display-serif text-[#F6C453]" : "font-display-sans text-[#FFC93C]"}`}>
                <CountUp value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-xs font-bold tracking-[0.25em] text-white/70">{s.label.toUpperCase()}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= PROGRAMS PREVIEW ================= */}
      <section id="home-work" className={`scroll-mt-28 py-16 sm:py-20 ${isA ? "bg-[#FFF9EF]" : "bg-[#F2FBF5]"}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="OUR WORK · FIVE PILLARS"
            title={isA ? <>Five promises we keep, <em className="text-[#C77F00]">every single day</em></> : <>Five ways we spread smiles every day ✨</>}
            subtitle="Each pillar is a separate, focused mission. Open Our Work to explore every program in detail."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => {
              const Icon = PILLAR_ICONS[i];
              return (
                <Reveal key={p.id} delay={(i % 3) * 0.08}>
                  <div
                    className={`group h-full overflow-hidden border bg-white shadow-md transition-all hover:-translate-y-2 hover:shadow-2xl ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}
                  >
                    <div className="relative h-48 overflow-hidden">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="h-full w-full" style={{ background: `linear-gradient(135deg, ${p.colorA}, ${p.colorB})` }} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <span className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center text-white shadow-lg ${isA ? "rounded-lg" : "rounded-2xl"}`} style={{ background: isA ? "#0A1F44" : p.colorA }}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className={`absolute bottom-3 left-4 px-3 py-1 text-[10px] font-black tracking-[0.2em] text-white ${isA ? "rounded bg-[#EAA200]/90 text-[#0A1F44]" : "rounded-full bg-white/20 backdrop-blur"}`}>
                        PILLAR 0{i + 1}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className={`text-lg font-black ${t.primaryText}`}>{p.title}</h3>
                      <p className="mt-1 text-[13px] font-semibold text-slate-500">{p.short}</p>
                      <p className="mt-2 text-sm italic text-slate-600">“{p.tagline}”</p>
                      <button onClick={() => onNavigate("programs")} className={`mt-4 flex items-center gap-1.5 text-[13px] font-black tracking-wide ${isA ? "text-[#C77F00]" : "text-[#FF7A29]"}`}>
                        EXPLORE PROGRAM <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
            {/* CTA card */}
            <Reveal delay={0.16}>
              <div className={`flex h-full flex-col items-start justify-center bg-gradient-to-br p-7 text-white ${t.gradientCta} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}>
                <Quote className="h-8 w-8 opacity-60" />
                <p className={`mt-3 text-2xl font-bold leading-snug ${t.displayFont}`}>
                  “Small hands, when joined, can lift an entire village.”
                </p>
                <p className="mt-2 text-sm text-white/70">— Veena Paliwal, Founder Inspiration</p>
                <button onClick={() => onNavigate("contact")} className={`mt-6 px-6 py-3 text-sm font-black ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
                  CONTACT US
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= UPLOADED VIDEOS ================= */}
      {videos.length > 0 && (
        <section className={`py-16 sm:py-20 ${isA ? "bg-[#FFF9EF]" : "bg-[#F2FBF5]"}`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading
              variant={variant}
              eyebrow="STORIES IN MOTION · VIDEOS"
              title={isA ? <>Watch our work <em className="text-[#C77F00]">in action</em></> : <>Watch our work in action 🎬</>}
              subtitle="Real field moments, camps, classrooms and community voices straight from the ground."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.slice(0, 6).map((v) => (
                <Reveal key={v.src}>
                  <div className={`overflow-hidden border bg-white shadow-md ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}>
                    <div className="relative bg-black">
                      <video
                        src={v.src}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div>
                        <span className={`inline-block px-2.5 py-0.5 text-[10px] font-black tracking-[0.2em] ${isA ? "rounded bg-[#0A1F44] text-[#F6C453]" : "rounded-full bg-[#FF7A29] text-white"}`}>
                          {v.tag.toUpperCase()}
                        </span>
                        <p className={`mt-1.5 text-sm font-black ${t.primaryText}`}>{v.title}</p>
                      </div>
                      <Play className={`h-4 w-4 shrink-0 ${isA ? "text-[#C77F00]" : "text-[#FF7A29]"}`} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 text-center">
              <button
                onClick={() => onNavigate("gallery")}
                className={`inline-flex items-center gap-2 px-7 py-3 text-sm font-black shadow-lg ${t.btnPrimary} ${isA ? "rounded-md" : "rounded-full"}`}
              >
                OPEN FULL GALLERY <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ================= TESTIMONIALS ================= */}
      <section className={`py-16 sm:py-20 ${isA ? "bg-white" : "bg-[#FFFDF6]"}`}>
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="VOICES OF CHANGE"
            title={isA ? <>Stories that keep us <em className="text-[#C77F00]">going</em></> : <>Stories that make our hearts full 💛</>}
          />
          <Reveal delay={0.1}>
            <div className={`relative mt-10 overflow-hidden border p-8 text-center shadow-xl sm:p-12 ${t.cardBorder} ${isA ? "rounded-2xl bg-[#FFF9EF]" : "rounded-[2.5rem] bg-white"}`}>
              <Quote className={`mx-auto h-10 w-10 ${isA ? "text-[#EAA200]" : "text-[#FF7A29]"}`} />
              <div className="relative mt-4 min-h-[140px]">
                <AnimatePresence mode="wait">
                  <motion.div key={quote} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.45 }}>
                    <p className={`mx-auto max-w-3xl text-lg italic leading-relaxed sm:text-xl ${t.primaryText} ${isA ? "font-cormorant font-semibold" : "font-medium"}`}>
                      “{testimonials[quote].quote}”
                    </p>
                    <div className="mt-6 flex items-center justify-center gap-3">
                      {testimonials[quote].image ? (
                        <img src={testimonials[quote].image} alt="" className={`h-12 w-12 object-cover ${isA ? "rounded-full" : "rounded-2xl"} ring-2 ${isA ? "ring-[#EAA200]" : "ring-[#FF7A29]"}`} />
                      ) : (
                        <span className={`flex h-12 w-12 items-center justify-center text-sm font-black text-white ${isA ? "rounded-full bg-[#0A1F44]" : "rounded-2xl bg-[#065F46]"}`}>
                          {testimonials[quote].name.charAt(0)}
                        </span>
                      )}
                      <div className="text-left">
                        <p className="text-sm font-black text-slate-900">{testimonials[quote].name}</p>
                        <p className="text-xs text-slate-500">{testimonials[quote].role}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="mt-6 flex items-center justify-center gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setQuote(i)} aria-label={`Testimonial ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all ${i === quote ? `w-9 ${isA ? "bg-[#EAA200]" : "bg-[#FF7A29]"}` : "w-2.5 bg-slate-300"}`} />
                ))}
              </div>
            </div>
          </Reveal>

          {/* bottom CTA */}
          <Reveal delay={0.15}>
            <div className={`mt-8 flex flex-col items-center justify-between gap-5 bg-gradient-to-r p-7 sm:flex-row sm:p-8 ${t.gradientCta} ${isA ? "rounded-2xl" : "rounded-[2rem]"} text-white`}>
              <div>
                <p className={`text-xl font-bold sm:text-2xl ${t.displayFont}`}>Have a question, an idea, or a village that needs us?</p>
                <p className="mt-1 text-sm text-white/70">We reply within 1–2 working days. Only one place to reach us — Contact Us.</p>
              </div>
              <button onClick={() => onNavigate("contact")} className={`group flex shrink-0 items-center gap-2 px-8 py-4 text-sm font-black shadow-xl ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
                CONTACT US <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

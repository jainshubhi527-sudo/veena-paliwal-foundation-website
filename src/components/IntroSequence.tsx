import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Play, Pause, SkipForward, VolumeX } from "lucide-react";
import Logo from "./Logo";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { Variant } from "../themes";

interface Props {
  onEnter: () => void;
  variant: Variant;
  onVariantChange: (v: Variant) => void;
}

const BRAND_STAGES = ["logo", "name", "tagline"] as const;
type BrandStage = (typeof BRAND_STAGES)[number];

export default function IntroSequence({ onEnter, variant, onVariantChange }: Props) {
  const { slides } = useSiteMedia();
  const [phase, setPhase] = useState<"brand" | "slideshow">("brand");
  const [brandStage, setBrandStage] = useState<BrandStage>("logo");
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  // ---- brand reveal auto-advance ----
  useEffect(() => {
    if (phase !== "brand") return;
    const order: BrandStage[] = ["logo", "name", "tagline"];
    const idx = order.indexOf(brandStage);
    const durations = [2000, 2100, 2600];
    const t = window.setTimeout(() => {
      if (idx < order.length - 1) setBrandStage(order[idx + 1]);
      else setPhase("slideshow");
    }, durations[idx]);
    return () => window.clearTimeout(t);
  }, [phase, brandStage]);

  // ---- slideshow auto-advance + progress ----
  useEffect(() => {
    if (phase !== "slideshow" || paused) return;
    setProgress(0);
    const start = Date.now();
    const DURATION = 3400;
    timerRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      setProgress(Math.min(100, (elapsed / DURATION) * 100));
      if (elapsed >= DURATION) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        if (slide < slides.length - 1) {
          setSlide((s) => s + 1);
        } else {
          onEnter();
        }
      }
    }, 50);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [phase, slide, paused, onEnter, slides.length]);

  const goSlide = useCallback((i: number) => {
    setSlide(i);
    setProgress(0);
  }, []);

  const current = slides[slide] || slides[0];

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-[#060F24] text-white"
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-[#EAA200]/15 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full bg-[#14306B] blur-[100px]" />
        <div className="absolute inset-0 dot-grid-light opacity-40" />
        {/* rotating ring */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
          <div className="animate-spin-slower h-[720px] w-[720px] rounded-full border border-dashed border-[#EAA200]/40" />
        </div>
      </div>

      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] text-[#F6C453]/90">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#EAA200]" />
          WELCOME
        </div>
        {/* variant mini toggle inside intro */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-md sm:flex">
            {(["A", "B"] as Variant[]).map((v) => (
              <button
                key={v}
                onClick={() => onVariantChange(v)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all ${
                  variant === v
                    ? "bg-[#EAA200] text-[#0A1F44] shadow-lg shadow-[#EAA200]/30"
                    : "text-white/60 hover:text-white"
                }`}
              >
                Variant {v}
              </button>
            ))}
          </div>
          <button
            onClick={onEnter}
            className="group flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-bold tracking-widest text-white/80 backdrop-blur-md transition hover:border-[#EAA200] hover:text-[#F6C453]"
          >
            SKIP INTRO <SkipForward className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* ============ PHASE: BRAND REVEAL ============ */}
      <AnimatePresence mode="wait">
        {phase === "brand" && (
          <motion.div
            key={brandStage}
            className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            {/* STAGE: LOGO */}
            {brandStage === "logo" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 90, damping: 14 }}
                  className="relative"
                >
                  <div className="animate-glow-pulse absolute inset-0 -z-10 scale-125 rounded-full bg-[#EAA200]/25 blur-3xl" />
                  <div className="rounded-[2rem] bg-white/95 p-6 shadow-[0_0_80px_-10px_rgba(234,162,0,0.6)] sm:p-8">
                    <Logo size={150} variant="mark" />
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 text-xs font-bold tracking-[0.5em] text-[#F6C453]"
                >
                  EST. WITH LOVE · INDIA
                </motion.p>
              </div>
            )}

            {/* STAGE: NAME */}
            {brandStage === "name" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="mb-5 rounded-2xl bg-white/95 p-3 shadow-2xl"
                >
                  <Logo size={72} variant="mark" />
                </motion.div>
                <div className="overflow-hidden">
                  <motion.h1
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="text-4xl font-black tracking-[0.06em] text-white sm:text-6xl md:text-7xl"
                  >
                    VEENA{" "}
                    <span className="text-shimmer-gold">PALIWAL</span>
                  </motion.h1>
                </div>
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="mt-4 flex items-center gap-3"
                >
                  <span className="h-[2px] w-10 bg-gradient-to-r from-transparent to-[#EAA200] sm:w-24" />
                  <p className="text-lg font-bold tracking-[0.55em] text-[#F6C453] sm:text-2xl">
                    FOUNDATION
                  </p>
                  <span className="h-[2px] w-10 bg-gradient-to-l from-transparent to-[#EAA200] sm:w-24" />
                </motion.div>
              </div>
            )}

            {/* STAGE: TAGLINE */}
            {brandStage === "tagline" && (
              <div className="flex flex-col items-center">
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mb-4 rounded-2xl bg-white/95 p-3"
                >
                  <Logo size={60} variant="mark" />
                </motion.div>
                <p className="text-sm font-extrabold tracking-[0.3em] text-white/85 sm:text-base">
                  VEENA PALIWAL FOUNDATION
                </p>
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="mt-6 rounded-2xl border border-[#EAA200]/40 bg-gradient-to-r from-[#EAA200]/10 via-[#EAA200]/20 to-[#EAA200]/10 px-6 py-5 backdrop-blur-sm sm:px-12"
                >
                  <p className="text-xl font-black tracking-[0.12em] text-white sm:text-3xl md:text-4xl">
                    “TOGETHER FOR A{" "}
                    <span className="text-shimmer-gold">BETTER TOMORROW</span>”
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.35em] text-[#F6C453] sm:text-xs">
                    <span>SEVA</span>
                    <span className="text-[#EAA200]">●</span>
                    <span>EMPOWERMENT</span>
                    <span className="text-[#EAA200]">●</span>
                    <span>TRANSFORMATION</span>
                  </div>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="mt-6 flex items-center gap-2 text-xs tracking-[0.25em] text-white/50"
                >
                  <VolumeX className="h-3.5 w-3.5" /> ENTERING SHOWCASE…
                </motion.p>
              </div>
            )}

            {/* brand progress dots */}
            <div className="absolute bottom-10 flex items-center gap-2.5">
              {BRAND_STAGES.map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    s === brandStage ? "w-10 bg-[#EAA200]" : "w-1.5 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============ PHASE: SLIDESHOW ============ */}
      <AnimatePresence>
        {phase === "slideshow" && (
          <motion.div
            key="slideshow"
            className="absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
            {/* bg image */}
            <AnimatePresence mode="sync">
              <motion.div
                key={slide}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9 }}
              >
                {current.image &&
                  (current.mediaType === "video" ? (
                    <video
                      src={current.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={current.image}
                      alt={current.title}
                      className="animate-kenburns h-full w-full object-cover"
                    />
                  ))}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060F24] via-[#060F24]/55 to-[#060F24]/30" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#060F24]/80 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* content */}
            <div className="absolute inset-0 flex flex-col justify-end pb-28 sm:justify-center sm:pb-0">
              <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`cap-${slide}`}
                    initial={{ opacity: 0, y: 34 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.55 }}
                    className="max-w-2xl"
                  >
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#EAA200] px-4 py-1.5 text-[11px] font-black tracking-[0.2em] text-[#0A1F44]">
                        {current.accent.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-bold tracking-[0.3em] text-[#F6C453]">
                        {current.eyebrow.toUpperCase()}
                      </span>
                    </div>
                    <h2 className="font-display-serif text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
                      {current.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                      {current.subtitle}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        onClick={onEnter}
                        className="group flex items-center gap-2 rounded-full bg-[#EAA200] px-7 py-3.5 text-sm font-black tracking-wide text-[#0A1F44] shadow-xl shadow-[#EAA200]/30 transition hover:bg-[#F6C453]"
                      >
                        ENTER HOME PAGE
                        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </button>
                      <button
                        onClick={() => setPaused((p) => !p)}
                        className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3.5 text-xs font-bold tracking-widest text-white backdrop-blur-md transition hover:bg-white/20"
                      >
                        {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                        {paused ? "RESUME" : "PAUSE"}
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* bottom controls */}
            <div className="absolute inset-x-0 bottom-0 z-20">
              <div className="mx-auto max-w-6xl px-6 pb-6 sm:px-10">
                <div className="mb-4 h-1 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#EAA200] to-[#F6C453] transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {slides.map((s, i) => (
                      <button
                        key={i}
                        onClick={() => goSlide(i)}
                        className={`group relative h-12 w-16 overflow-hidden rounded-lg border-2 transition-all sm:h-14 sm:w-24 ${
                          i === slide ? "border-[#EAA200]" : "border-white/20 opacity-60 hover:opacity-100"
                        }`}
                        aria-label={`Go to slide ${i + 1}`}
                      >
                        {s.image ? (
                          s.mediaType === "video" ? (
                            <video src={s.image} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                          ) : (
                            <img src={s.image} alt="" className="h-full w-full object-cover" />
                          )
                        ) : (
                          <span className="flex h-full w-full items-center justify-center bg-[#14306B] text-xs font-black text-[#F6C453]">
                            0{i + 1}
                          </span>
                        )}
                        {i === slide && <div className="absolute inset-0 bg-[#EAA200]/20" />}
                      </button>
                    ))}
                  </div>
                  <p className="hidden text-xs font-bold tracking-[0.3em] text-white/60 sm:block">
                    {String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")} · AUTO-ENTERING HOME
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

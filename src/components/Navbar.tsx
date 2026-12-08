import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronRight } from "lucide-react";
import Logo from "./Logo";
import { THEMES, type Variant } from "../themes";

export type PageKey = "home" | "about" | "programs" | "gallery" | "contact";

interface Props {
  page: PageKey;
  onNavigate: (p: PageKey) => void;
  variant: Variant;
}

const LINKS: { key: PageKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "about", label: "About Us" },
  { key: "programs", label: "Our Work" },
  { key: "gallery", label: "Gallery" },
  { key: "contact", label: "Contact Us" },
];

export default function Navbar({ page, onNavigate, variant }: Props) {
  const t = THEMES[variant];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [page]);

  const isA = variant === "A";

  return (
    <>
      {/* top ribbon */}
      <div
        className={`${isA ? "bg-[#0A1F44]" : "bg-[#06382A]"} relative z-[60] text-white`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] sm:px-6">
          <p className="truncate">
            <span className={isA ? "text-[#F6C453]" : "text-[#FFC93C]"}>●</span> TOGETHER FOR A BETTER TOMORROW
            <span className="ml-3 hidden text-white/60 sm:inline">SEVA · EMPOWERMENT · TRANSFORMATION</span>
          </p>
          <a href="tel:+911410000000" className="hidden items-center gap-1.5 text-white/80 hover:text-white sm:flex">
            <Phone className="h-3 w-3" /> +91 141 000 0000
          </a>
        </div>
      </div>

      {/* main nav */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isA
            ? `${t.navBg} ${scrolled ? "shadow-lg shadow-[#0A1F44]/10" : ""} border-b border-[#E9D9AE]`
            : `px-3 pt-3 sm:px-5`
        }`}
      >
        <div
          className={
            isA
              ? "mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
              : `mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full border border-[#065F46]/10 bg-white/85 px-4 py-2.5 shadow-xl shadow-[#065F46]/10 backdrop-blur-xl transition-all sm:px-6 ${scrolled ? "py-2" : "py-3"}`
          }
        >
          {/* brand */}
          <button onClick={() => onNavigate("home")} className="group flex items-center gap-3 text-left">
            <span className={`shrink-0 overflow-hidden ${isA ? "rounded-lg" : "rounded-full"} bg-white shadow-md ring-1 ring-black/5`}>
              <Logo size={isA ? 46 : 44} variant="mark" />
            </span>
            <span className="leading-tight">
              <span className={`block text-[15px] font-black tracking-[0.06em] sm:text-lg ${t.primaryText} ${t.displayFont}`}>
                VEENA PALIWAL
              </span>
              <span className={`block text-[10px] font-bold tracking-[0.42em] sm:text-[11px] ${isA ? "text-[#0A1F44]/70" : "text-[#065F46]/70"}`}>
                FOUNDATION
              </span>
            </span>
          </button>

          {/* desktop links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const active = page === l.key;
              return (
                <button
                  key={l.key}
                  onClick={() => onNavigate(l.key)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-bold tracking-wide transition-all ${
                    active
                      ? isA
                        ? "bg-[#0A1F44] text-white shadow-md"
                        : "bg-[#065F46] text-white shadow-md"
                      : isA
                        ? "text-[#0A1F44]/70 hover:bg-[#0A1F44]/5 hover:text-[#0A1F44]"
                        : "text-[#06382A]/70 hover:bg-[#065F46]/10 hover:text-[#06382A]"
                  }`}
                >
                  {l.label}
                  {active && !isA && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-6 -translate-x-1/2 rounded-full bg-[#FF7A29]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("contact")}
              className={`hidden items-center gap-1.5 px-5 py-2.5 text-[13px] font-black tracking-wide shadow-lg transition-transform hover:-translate-y-0.5 sm:flex ${
                isA
                  ? "rounded-md bg-[#EAA200] text-[#0A1F44] shadow-[#EAA200]/30 hover:bg-[#F0B429]"
                  : "rounded-full bg-[#FF7A29] text-white shadow-[#FF7A29]/30 hover:bg-[#ff8f47]"
              }`}
            >
              CONTACT US <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setOpen((o) => !o)}
              className={`flex h-10 w-10 items-center justify-center transition lg:hidden ${
                isA ? "rounded-md bg-[#0A1F44] text-white" : "rounded-full bg-[#065F46] text-white"
              }`}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`overflow-hidden lg:hidden ${isA ? "" : "px-3 pb-3"}`}
            >
              <div
                className={
                  isA
                    ? "border-t border-[#E9D9AE] bg-white px-4 py-4"
                    : "mt-2 rounded-3xl border border-[#065F46]/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl"
                }
              >
                {LINKS.map((l, i) => (
                  <motion.button
                    key={l.key}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => onNavigate(l.key)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-sm font-bold ${
                      isA ? "rounded-lg" : "rounded-2xl"
                    } ${
                      page === l.key
                        ? isA
                          ? "bg-[#0A1F44] text-white"
                          : "bg-[#065F46] text-white"
                        : isA
                          ? "text-[#0A1F44]/75 hover:bg-[#0A1F44]/5"
                          : "text-[#06382A]/75 hover:bg-[#065F46]/5"
                    }`}
                  >
                    {l.label}
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

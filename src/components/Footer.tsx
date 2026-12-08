import { MapPin, Phone, Mail, Clock, ArrowRight, Heart, Globe, Share2, AtSign, Rss } from "lucide-react";
import Logo from "./Logo";
import type { PageKey } from "./Navbar";
import type { Variant } from "../themes";

interface Props {
  variant: Variant;
  onNavigate: (p: PageKey) => void;
}

export default function Footer({ variant, onNavigate }: Props) {
  const isA = variant === "A";
  const accent = isA ? "text-[#F6C453]" : "text-[#FFC93C]";
  const accentBg = isA ? "bg-[#EAA200]" : "bg-[#FF7A29]";

  return (
    <footer className={`${isA ? "bg-[#0A1F44]" : "bg-[#06382A]"} relative overflow-hidden text-white`}>
      {/* decorative wave top */}
      <svg viewBox="0 0 1440 60" className={`block w-full ${isA ? "text-[#FFF9EF]" : "text-[#FFFDF6]"}`} preserveAspectRatio="none" style={{ height: 46 }}>
        <path
          d="M0,0 L1440,0 L1440,12 C1200,52 960,58 720,34 C480,10 240,8 0,34 Z"
          fill="currentColor"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-5 pb-10 pt-6 sm:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* brand */}
          <div>
            <div className="inline-block rounded-2xl bg-white p-3">
              <Logo size={64} variant="mark" />
            </div>
            <p className="mt-4 text-lg font-black tracking-wide">
              VEENA PALIWAL <span className={accent}>FOUNDATION</span>
            </p>
            <p className="mt-1 text-[11px] font-bold tracking-[0.3em] text-white/50">
              TOGETHER FOR A BETTER TOMORROW
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Seva · Empowerment · Transformation — serving health, education, environment, justice and
              livelihoods across rural India.
            </p>
            <div className="mt-4 flex gap-2">
              {[Globe, Share2, AtSign, Rss].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/25"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* explore */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">EXPLORE</p>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {(
                [
                  ["home", "Home"],
                  ["about", "About Us"],
                  ["programs", "Our Work & Programs"],
                  ["gallery", "Gallery"],
                  ["contact", "Contact Us"],
                ] as [PageKey, string][]
              ).map(([key, label]) => (
                <li key={key}>
                  <button
                    onClick={() => onNavigate(key)}
                    className="group flex items-center gap-2 text-white/75 transition hover:text-white"
                  >
                    <ArrowRight className={`h-3.5 w-3.5 ${accent} transition-transform group-hover:translate-x-1`} />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* pillars */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">OUR FIVE PILLARS</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {["Health & Wellness", "Environmental Sustainability", "Education & Skill Development", "Legal Aid & Advocacy", "Livelihoods & Microfinance"].map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accentBg}`} />
                  <button onClick={() => onNavigate("programs")} className="text-left hover:text-white">
                    {p}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* contact */}
          <div>
            <p className="text-xs font-black tracking-[0.3em] text-white/50">REACH US</p>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex gap-2.5">
                <MapPin className={`h-4 w-4 shrink-0 ${accent}`} />
                Veena Paliwal Foundation, Seva Bhawan, Jaipur, Rajasthan 302001, India
              </li>
              <li className="flex gap-2.5">
                <Phone className={`h-4 w-4 shrink-0 ${accent}`} /> +91 141 000 0000
              </li>
              <li className="flex gap-2.5">
                <Mail className={`h-4 w-4 shrink-0 ${accent}`} /> hello@veenapaliwalfoundation.org
              </li>
              <li className="flex gap-2.5">
                <Clock className={`h-4 w-4 shrink-0 ${accent}`} /> Mon – Sat · 9:00 AM – 6:00 PM
              </li>
            </ul>
            <button
              onClick={() => onNavigate("contact")}
              className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-black tracking-wide transition-transform hover:-translate-y-0.5 ${accentBg} ${isA ? "text-[#0A1F44]" : "text-white"}`}
            >
              CONTACT US
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Veena Paliwal Foundation. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className={`h-3.5 w-3.5 ${isA ? "fill-[#EAA200] text-[#EAA200]" : "fill-[#FF7A29] text-[#FF7A29]"}`} /> for a better tomorrow
          </p>
        </div>
      </div>
    </footer>
  );
}

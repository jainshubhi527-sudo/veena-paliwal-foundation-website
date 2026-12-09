import { motion } from "framer-motion";
import {
  HeartHandshake, Eye, Target, HandHeart, Leaf, GraduationCap,
  Scale, Banknote, Stethoscope, ChevronRight, BadgeCheck,
} from "lucide-react";
import Logo from "../components/Logo";
import { Reveal, SectionHeading, PageHero, CountUp } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { TIMELINE, STATS } from "../data/content";
import { useSiteMedia } from "../context/SiteMediaContext";
import type { PageKey } from "../components/Navbar";

const VALUES = [
  { icon: HandHeart, title: "Seva First", text: "Service before self — every program begins by listening to the village." },
  { icon: BadgeCheck, title: "Trust & Transparency", text: "Every donation tracked, every camp photographed, every report shared." },
  { icon: HeartHandshake, title: "Dignity for All", text: "We support, never patronise. Communities lead; we walk beside." },
  { icon: Leaf, title: "Sustainability", text: "Plant trees, build skills and savings that outlive any single project." },
];

const PILLARS = [
  { icon: Stethoscope, title: "Health & Wellness", text: "Mobile camps & maternal care" },
  { icon: Leaf, title: "Environment", text: "Plantation & clean villages" },
  { icon: GraduationCap, title: "Education & Skills", text: "Centres & scholarships" },
  { icon: Scale, title: "Legal Aid", text: "Rights & entitlements" },
  { icon: Banknote, title: "Livelihoods", text: "SHGs & microfinance" },
];

export default function AboutPage({ variant, onNavigate }: { variant: Variant; onNavigate: (p: PageKey) => void }) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots } = useSiteMedia();

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="ABOUT US · OUR STORY"
        title={isA ? <>The story behind <em className="text-[#F6C453]">the smile</em></> : <>The story behind every smile 😊</>}
        subtitle="Veena Paliwal Foundation began with 18 children under a peepal tree. Today it is a family of volunteers, teachers, doctors and village leaders serving 240+ villages."
        image={slots.aboutHero}
      />

      {/* founder / origin */}
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className={`relative bg-white p-5 shadow-2xl ${isA ? "rounded-2xl border border-[#E9D9AE]" : "rounded-[2.5rem]"}`}>
              <div className={`flex justify-center py-4 ${isA ? "bg-[#FFF9EF] rounded-xl" : "bg-[#F2FBF5] rounded-[2rem]"}`}>
                <Logo size={150} />
              </div>
              {(slots.aboutLeft || slots.aboutRight) && (
                <div className={`mt-4 grid gap-3 ${slots.aboutLeft && slots.aboutRight ? "grid-cols-2" : "grid-cols-1"}`}>
                  {slots.aboutLeft && (
                    <img src={slots.aboutLeft} alt="Village school" className={`h-36 w-full object-cover ${isA ? "rounded-xl" : "rounded-3xl"}`} />
                  )}
                  {slots.aboutRight && (
                    <img src={slots.aboutRight} alt="Unity" className={`h-36 w-full object-cover ${isA ? "rounded-xl" : "rounded-3xl"}`} />
                  )}
                </div>
              )}
              <div className={`absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap px-5 py-2 text-[11px] font-black tracking-[0.25em] text-white shadow-lg ${isA ? "rounded-full bg-[#0A1F44]" : "rounded-full bg-[#FF7A29]"}`}>
                {isA ? "✦ OUR EMBLEM ✦" : "💛 OUR EMBLEM 💛"}
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              variant={variant}
              align="left"
              eyebrow="WHY WE EXIST"
              title={isA ? <>Named with love, <em className="text-[#C77F00]">built with seva</em></> : <>Named with love, built with seva 🪔</>}
            />
            <Reveal delay={0.1}>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-600">
                <p>
                  <strong className={t.primaryText}>Veena Paliwal Foundation</strong> carries the name and values of a
                  mother who believed no guest should leave hungry and no child should leave uneducated. What began as
                  weekend tuitions by her family has grown into a movement of{" "}
                  <strong>teachers, doctors, lawyers, farmers and youth volunteers</strong>.
                </p>
                <p>
                  We work only where we are invited — inside villages, beside anganwadis and panchayats — so change is
                  owned by the community, not imposed on it. Health camps fund trust, classrooms build dreams, trees heal
                  land, legal aid restores rights, and micro-loans turn courage into income.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.18}>
              <div className={`mt-6 grid gap-4 sm:grid-cols-2`}>
                <div className={`border p-5 ${isA ? "rounded-xl border-[#E9D9AE] bg-white" : "rounded-3xl border-[#065F46]/10 bg-white shadow-md"}`}>
                  <span className={`flex h-11 w-11 items-center justify-center text-white ${isA ? "rounded-lg bg-[#0A1F44]" : "rounded-2xl bg-[#065F46]"}`}>
                    <Target className="h-5 w-5" />
                  </span>
                  <p className={`mt-3 text-sm font-black ${t.primaryText}`}>OUR MISSION</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Dignified health, joyful learning and self-reliant incomes for every rural household we serve.</p>
                </div>
                <div className={`border p-5 ${isA ? "rounded-xl border-[#E9D9AE] bg-white" : "rounded-3xl border-[#065F46]/10 bg-white shadow-md"}`}>
                  <span className={`flex h-11 w-11 items-center justify-center ${isA ? "rounded-lg bg-[#EAA200] text-[#0A1F44]" : "rounded-2xl bg-[#FF7A29] text-white"}`}>
                    <Eye className="h-5 w-5" />
                  </span>
                  <p className={`mt-3 text-sm font-black ${t.primaryText}`}>OUR VISION</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">Self-confident villages where daughters study, mothers earn and elders live with care.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* values */}
      <section className={`py-14 ${isA ? "bg-white border-y border-[#E9D9AE]" : "bg-[#F2FBF5]"}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            variant={variant}
            eyebrow="WHAT WE STAND FOR"
            title={isA ? <>Four values, <em className="text-[#C77F00]">zero compromise</em></> : <>Four values, zero compromise 🤝</>}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07}>
                <div className={`group h-full border bg-white p-6 text-center shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}>
                  <span className={`mx-auto flex h-14 w-14 items-center justify-center text-white transition-transform group-hover:scale-110 ${isA ? "rounded-full bg-[#0A1F44]" : "rounded-2xl"}`} style={isA ? {} : { background: ["#065F46", "#FF7A29", "#E9A100", "#0A7A5B"][i] }}>
                    <v.icon className="h-6 w-6" />
                  </span>
                  <p className={`mt-4 text-base font-black ${t.primaryText}`}>{v.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* timeline */}
      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <SectionHeading
          variant={variant}
          eyebrow="OUR JOURNEY"
          title={isA ? <>Milestones of <em className="text-[#C77F00]">a movement</em></> : <>Milestones of a movement 🚀</>}
          subtitle="From 18 children to 60,000+ lives — every year added a new promise."
        />
        <div className="relative mt-12">
          <div className={`absolute left-5 top-0 h-full w-1 rounded-full sm:left-1/2 sm:-translate-x-1/2 ${isA ? "bg-[#E9D9AE]" : "bg-[#065F46]/10"}`} />
          <div className="space-y-8">
            {TIMELINE.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal key={item.year} delay={0.05}>
                  <div className={`relative flex gap-6 sm:items-center ${left ? "sm:flex-row" : "sm:flex-row-reverse"}`}>
                    <span className={`absolute left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full text-[11px] font-black text-white shadow-lg ring-4 sm:left-1/2 ${isA ? "bg-[#0A1F44] ring-[#FFF9EF]" : "bg-[#FF7A29] ring-[#FFFDF6]"}`}>
                      {item.year.slice(2)}
                    </span>
                    <div className={`ml-14 flex-1 sm:ml-0 ${left ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                      <div className={`inline-block border bg-white p-5 text-left shadow-md ${t.cardBorder} ${isA ? "rounded-xl" : "rounded-3xl"}`}>
                        <p className={`text-xs font-black tracking-[0.3em] ${isA ? "text-[#C77F00]" : "text-[#FF7A29]"}`}>{item.year}</p>
                        <p className={`mt-1 text-base font-black ${t.primaryText}`}>{item.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                      </div>
                    </div>
                    <div className="hidden flex-1 sm:block" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* pillars strip */}
      <section className={`bg-gradient-to-r py-14 text-white ${t.gradientCta}`}>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading variant={variant} eyebrow="ONE FAMILY · FIVE ARMS" title="How the five pillars hold each other" light />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PILLARS.map((p, i) => (
              <motion.button
                key={p.title}
                whileHover={{ y: -6 }}
                onClick={() => onNavigate("programs")}
                className={`border border-white/15 bg-white/10 p-5 text-center backdrop-blur transition hover:bg-white/20 ${isA ? "rounded-xl" : "rounded-3xl"}`}
              >
                <p.icon className={`mx-auto h-7 w-7 ${isA ? "text-[#F6C453]" : "text-[#FFC93C]"}`} />
                <p className="mt-2 text-sm font-black">{p.title}</p>
                <p className="mt-0.5 text-xs text-white/60">{p.text}</p>
                <p className={`mt-2 text-[10px] font-black tracking-[0.2em] ${isA ? "text-[#F6C453]" : "text-[#FFC93C]"}`}>0{i + 1}</p>
              </motion.button>
            ))}
          </div>
          {/* mini stats */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black"><CountUp value={s.value} suffix={s.suffix} /></p>
                <p className="mt-1 text-[11px] font-bold tracking-[0.2em] text-white/60">{s.label.toUpperCase()}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button onClick={() => onNavigate("programs")} className={`group inline-flex items-center gap-2 px-8 py-4 text-sm font-black shadow-xl ${t.btnAccent} ${isA ? "rounded-md" : "rounded-full"}`}>
              EXPLORE OUR WORK <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

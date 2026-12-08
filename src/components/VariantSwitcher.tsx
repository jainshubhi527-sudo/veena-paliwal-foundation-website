import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Palette, Check, Sparkles, ChevronUp } from "lucide-react";
import { THEMES, type Variant } from "../themes";

interface Props {
  variant: Variant;
  onChange: (v: Variant) => void;
}

export default function VariantSwitcher({ variant, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="w-72 overflow-hidden rounded-2xl border border-black/10 bg-white/95 shadow-2xl backdrop-blur-xl"
          >
            <div className="bg-gradient-to-r from-[#0A1F44] to-[#14306B] px-4 py-3 text-white">
              <p className="flex items-center gap-1.5 text-xs font-black tracking-[0.2em]">
                <Sparkles className="h-3.5 w-3.5 text-[#F6C453]" /> CHOOSE DESIGN VARIANT
              </p>
              <p className="mt-0.5 text-[11px] text-white/60">Same foundation, two distinct looks</p>
            </div>
            <div className="space-y-2 p-3">
              {(Object.keys(THEMES) as Variant[]).map((v) => {
                const t = THEMES[v];
                const active = variant === v;
                return (
                  <button
                    key={v}
                    onClick={() => {
                      onChange(v);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-all ${
                      active ? "border-[#EAA200] bg-[#FEF3D6]/50" : "border-transparent hover:bg-black/5"
                    }`}
                  >
                    <span className="flex -space-x-2">
                      <span
                        className="h-9 w-9 rounded-full border-2 border-white shadow"
                        style={{ background: t.primary }}
                      />
                      <span
                        className="h-9 w-9 rounded-full border-2 border-white shadow"
                        style={{ background: t.accent }}
                      />
                      <span
                        className="h-9 w-9 rounded-full border-2 border-white shadow"
                        style={{ background: t.accentSoft }}
                      />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-black text-slate-900">
                        {t.label} · {t.sublabel}
                      </span>
                      <span className="block text-[11px] leading-snug text-slate-500">{t.description}</span>
                    </span>
                    {active && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A1F44] text-white">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((o) => !o)}
        className="group flex items-center gap-2.5 rounded-full bg-[#0A1F44] py-2 pl-2 pr-4 text-white shadow-2xl shadow-[#0A1F44]/40 ring-1 ring-white/20"
      >
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#EAA200] to-[#F6C453] text-[#0A1F44]">
          {open ? <ChevronUp className="h-5 w-5" /> : <Palette className="h-5 w-5" />}
          <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7A29] text-[10px] font-black text-white ring-2 ring-[#0A1F44]">
            {variant}
          </span>
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[10px] font-bold tracking-[0.25em] text-white/60">DESIGN</span>
          <span className="block text-[13px] font-black">
            {variant === "A" ? "Royal Heritage" : "Sunrise Hope"}
          </span>
        </span>
      </motion.button>
    </div>
  );
}

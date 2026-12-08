export type Variant = "A" | "B";

export interface Theme {
  id: Variant;
  label: string;
  sublabel: string;
  description: string;
  // core surfaces
  pageBg: string;
  sectionAlt: string;
  navBg: string;
  navText: string;
  footerBg: string;
  // brand
  primary: string; // hex for inline styles
  primaryDeep: string;
  accent: string;
  accentSoft: string;
  ink: string;
  muted: string;
  // tailwind helpers
  primaryBg: string;
  primaryText: string;
  accentBg: string;
  accentText: string;
  gradientHero: string;
  gradientCta: string;
  cardBg: string;
  cardBorder: string;
  chipBg: string;
  btnPrimary: string;
  btnAccent: string;
  btnGhost: string;
  divider: string;
  displayFont: string;
  radius: string;
}

export const THEMES: Record<Variant, Theme> = {
  A: {
    id: "A",
    label: "Variant A",
    sublabel: "Royal Heritage",
    description: "Classic navy & gold · centered · serif elegance",
    pageBg: "bg-[#FFF9EF]",
    sectionAlt: "bg-white",
    navBg: "bg-white/95",
    navText: "text-[#0A1F44]",
    footerBg: "bg-[#0A1F44]",
    primary: "#0A1F44",
    primaryDeep: "#060F24",
    accent: "#EAA200",
    accentSoft: "#FEF3D6",
    ink: "#0A1F44",
    muted: "#5A6B8A",
    primaryBg: "bg-[#0A1F44]",
    primaryText: "text-[#0A1F44]",
    accentBg: "bg-[#EAA200]",
    accentText: "text-[#EAA200]",
    gradientHero: "from-[#FFF9EF] via-[#FFF3D6]/60 to-white",
    gradientCta: "from-[#0A1F44] via-[#10295A] to-[#0A1F44]",
    cardBg: "bg-white",
    cardBorder: "border-[#E9D9AE]/80",
    chipBg: "bg-[#0A1F44]/5 border-[#0A1F44]/15",
    btnPrimary: "bg-[#0A1F44] text-white hover:bg-[#14306B]",
    btnAccent: "bg-[#EAA200] text-[#0A1F44] hover:bg-[#F0B429]",
    btnGhost: "border-[#0A1F44]/20 text-[#0A1F44] hover:bg-[#0A1F44] hover:text-white",
    divider: "from-transparent via-[#EAA200] to-transparent",
    displayFont: "font-display-serif",
    radius: "rounded-xl",
  },
  B: {
    id: "B",
    label: "Variant B",
    sublabel: "Sunrise Hope",
    description: "Modern emerald & sunrise orange · playful · rounded",
    pageBg: "bg-[#FFFDF6]",
    sectionAlt: "bg-[#F2FBF5]",
    navBg: "bg-white/80 backdrop-blur-xl",
    navText: "text-[#06382A]",
    footerBg: "bg-[#06382A]",
    primary: "#065F46",
    primaryDeep: "#06382A",
    accent: "#FF7A29",
    accentSoft: "#FFF0E3",
    ink: "#06382A",
    muted: "#4D6B5E",
    primaryBg: "bg-[#065F46]",
    primaryText: "text-[#065F46]",
    accentBg: "bg-[#FF7A29]",
    accentText: "text-[#FF7A29]",
    gradientHero: "from-[#FFF8E8] via-[#FFFDF6] to-[#E8F7EE]",
    gradientCta: "from-[#065F46] via-[#0A7A5B] to-[#06382A]",
    cardBg: "bg-white",
    cardBorder: "border-[#065F46]/10",
    chipBg: "bg-[#065F46]/5 border-[#065F46]/15",
    btnPrimary: "bg-[#065F46] text-white hover:bg-[#0A7A5B]",
    btnAccent: "bg-[#FF7A29] text-white hover:bg-[#ff8f47]",
    btnGhost: "border-[#065F46]/25 text-[#06382A] hover:bg-[#065F46] hover:text-white",
    divider: "from-transparent via-[#FF7A29] to-transparent",
    displayFont: "font-display-sans",
    radius: "rounded-[1.75rem]",
  },
};

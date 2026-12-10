interface LogoProps {
  size?: number;
  variant?: "full" | "mark";
  light?: boolean;
}

/**
 * Hand-crafted SVG recreation of the Veena Paliwal Foundation emblem:
 * outer arc, gold star, central figure with raised arms, two side
 * figures, golden leaves and navy caring hands over a gold horizon.
 */
export default function Logo({ size = 120, variant = "full", light = false }: LogoProps) {
  const navy = light ? "#FFFFFF" : "#041A3B";
  const navySoft = light ? "#F5B727" : "#0A2857";
  const gold = "#E8A108";
  const goldLight = "#F5B727";

  const mark = (
    <svg viewBox="0 0 240 200" width={size} height={(size * 200) / 240} fill="none" aria-label="Veena Paliwal Foundation emblem">
      {/* outer arc */}
      <path
        d="M24 118 C 24 52, 74 14, 120 14 C 166 14, 216 52, 216 118"
        stroke={navy}
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* gold star */}
      <path
        d="M120 38 L124.7 50.2 L137.6 50.6 L127.2 58.2 L131 70.7 L120 63.6 L109 70.7 L112.8 58.2 L102.4 50.6 L115.3 50.2 Z"
        fill={gold}
      />
      {/* central figure */}
      <circle cx="120" cy="88" r="14" fill={navy} />
      <path
        d="M120 118 C 108 100, 96 84, 86 52 C 84 46, 90 42, 94 48 C 104 62, 112 74, 120 84 C 128 74, 136 62, 146 48 C 150 42, 156 46, 154 52 C 144 84, 132 100, 120 118 Z M120 118 C 118 138, 116 156, 120 178 C 124 156, 122 138, 120 118 Z"
        fill={navy}
      />
      {/* central torso wedge */}
      <path d="M104 108 L120 178 L136 108 C 130 116, 120 122, 120 122 C 120 122, 110 116, 104 108 Z" fill={navy} />
      {/* side figures heads */}
      <circle cx="58" cy="100" r="14" fill={gold} />
      <circle cx="182" cy="100" r="14" fill={gold} />
      {/* golden leaves */}
      <path
        d="M46 118 C 66 122, 96 132, 112 168 C 92 158, 62 146, 46 118 Z"
        fill={gold}
      />
      <path d="M52 128 C 70 136, 88 146, 104 162" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M194 118 C 174 122, 144 132, 128 168 C 148 158, 178 146, 194 118 Z"
        fill={gold}
      />
      <path d="M188 128 C 170 136, 152 146, 136 162" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {/* navy hands */}
      <path
        d="M14 130 C 20 158, 52 180, 104 186 C 96 176, 76 168, 64 160 C 76 158, 88 160, 98 168 C 84 152, 60 138, 26 124 C 20 121, 12 124, 14 130 Z"
        fill={navy}
      />
      <path
        d="M226 130 C 220 158, 188 180, 136 186 C 144 176, 164 168, 176 160 C 164 158, 152 160, 142 168 C 156 152, 180 138, 214 124 C 220 121, 228 124, 226 130 Z"
        fill={navy}
      />
      {/* gold horizon */}
      <path d="M28 196 C 70 184, 170 184, 212 196 C 170 190, 70 190, 28 196 Z" fill={gold} />
      <path d="M44 199 C 84 191, 156 191, 196 199" stroke={goldLight} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* soft glow dots */}
      <circle cx="120" cy="14" r="3" fill={gold} opacity="0.9" />
    </svg>
  );

  if (variant === "mark") return mark;

  return (
    <div className="flex flex-col items-center text-center">
      {mark}
      <div className="mt-3">
        <p
          className="font-extrabold tracking-[0.08em] leading-none"
          style={{ color: navy, fontSize: size * 0.155 }}
        >
          VEENA PALIWAL
        </p>
        <div className="mt-1.5 flex items-center justify-center gap-2">
          <span className="h-[3px] w-8 rounded-full" style={{ background: gold }} />
          <p
            className="font-bold tracking-[0.42em] leading-none"
            style={{ color: navySoft, fontSize: size * 0.105 }}
          >
            FOUNDATION
          </p>
          <span className="h-[3px] w-8 rounded-full" style={{ background: gold }} />
        </div>
        <p
          className="mt-2 font-semibold tracking-[0.18em]"
          style={{ color: navy, fontSize: size * 0.062, opacity: 0.85 }}
        >
          SEVA <span style={{ color: gold }}>●</span> EMPOWERMENT <span style={{ color: gold }}>●</span> TRANSFORMATION
        </p>
      </div>
    </div>
  );
}

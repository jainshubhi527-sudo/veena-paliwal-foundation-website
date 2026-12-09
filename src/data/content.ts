export const IMAGES = {
  heroChildren: "",
  classroom: "",
  girlsUniform: "",
  ruralSchool: "",
  indiaMap: "",
  handsUp: "",
  healthCheck: "",
  doctor: "",
  surgery: "",
  glove: "",
  plantGroup: "",
  plantSapling: "",
  plantCouple: "",
  plantCare: "",
  womenCelebration: "",
  womenTraditional: "",
  womenGame: "",
  farmers: "",
  childrenWalk: "",
  mistyMorning: "",
  handsUnity: "",
  handsStack: "",
  officerHelp: "",
  tailoring: "",
  sewing: "",
  sewingSmile: "",
};

export interface Slide {
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: string;
}

export const INTRO_SLIDES: Slide[] = [
  {
    image:
      "https://images.pexels.com/photos/11907240/pexels-photo-11907240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Seva • Empowerment • Transformation",
    title: "Together for a Better Tomorrow",
    subtitle: "Walking beside every child, every mother, every village — from sunrise classrooms to self-reliant futures.",
    accent: "Education First",
  },
  {
    image:
      "https://images.pexels.com/photos/20556421/pexels-photo-20556421.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Education & Skill Development",
    title: "Every Child in School, Every Dream in Reach",
    subtitle: "Learning centres, scholarships, digital literacy and skill labs lighting up rural childhoods.",
    accent: "12,000+ learners",
  },
  {
    image:
      "https://images.pexels.com/photos/7179255/pexels-photo-7179255.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    eyebrow: "Health & Wellness",
    title: "Care that Reaches the Last Mile",
    subtitle: "Mobile health camps, maternal care, eye check-ups and wellness screening for remote families.",
    accent: "180+ health camps",
  },
  {
    image: "",
    eyebrow: "Environment & Livelihoods",
    title: "Green Hands, Growing Incomes",
    subtitle: "Tree plantation, clean villages, tailoring units and microfinance for women-led households.",
    accent: "45,000+ saplings",
  },
];

export interface Program {
  id: string;
  icon: string; // lucide key mapped in component
  title: string;
  short: string;
  tagline: string;
  image: string;
  gallery: string[];
  points: string[];
  stats: { value: number; suffix: string; label: string }[];
  colorA: string;
  colorB: string;
}

export const PROGRAMS: Program[] = [
  {
    id: "health",
    icon: "heart-pulse",
    title: "Health & Wellness",
    short: "Mobile camps, maternal care & screening",
    tagline: "Healthy families build hopeful villages.",
    image: "",
    gallery: [],
    points: [
      "Free mobile health & eye camps in remote blocks every month",
      "Maternal, newborn and adolescent health counselling",
      "Anaemia, BP & diabetes screening with referral support",
      "Menstrual health, nutrition and hygiene workshops",
    ],
    stats: [
      { value: 180, suffix: "+", label: "Health camps held" },
      { value: 42, suffix: "K", label: "People screened" },
      { value: 96, suffix: "%", label: "Follow-up care rate" },
    ],
    colorA: "#E11D48",
    colorB: "#FB7185",
  },
  {
    id: "environment",
    icon: "sprout",
    title: "Environmental Sustainability",
    short: "Plantation, clean water & green villages",
    tagline: "Plant today, breathe tomorrow.",
    image: "",
    gallery: [],
    points: [
      "Village plantation drives with native fruit & shade species",
      "School eco-clubs and kitchen-garden training",
      "Clean water, waste segregation and plastic-free bazaars",
      "Pond revival and rainwater harvesting support",
    ],
    stats: [
      { value: 45, suffix: "K+", label: "Saplings planted" },
      { value: 120, suffix: "+", label: "Eco-clubs active" },
      { value: 38, suffix: "", label: "Villages greened" },
    ],
    colorA: "#059669",
    colorB: "#34D399",
  },
  {
    id: "education",
    icon: "book-open",
    title: "Education & Skill Development",
    short: "Learning centres, scholarships & labs",
    tagline: "No child out of school, no youth without skill.",
    image: "",
    gallery: [],
    points: [
      "After-school learning centres for first-generation learners",
      "Scholarships, uniforms, books & exam mentoring",
      "Digital literacy and spoken-English labs for youth",
      "Career guidance, tailoring, computer & craft skills",
    ],
    stats: [
      { value: 12, suffix: "K+", label: "Learners supported" },
      { value: 64, suffix: "", label: "Learning centres" },
      { value: 91, suffix: "%", label: "Pass improvement" },
    ],
    colorA: "#2563EB",
    colorB: "#60A5FA",
  },
  {
    id: "legal",
    icon: "scale",
    title: "Legal Aid & Advocacy",
    short: "Rights awareness & free legal help",
    tagline: "Justice should never depend on income.",
    image: "",
    gallery: [],
    points: [
      "Free legal aid clinics for women & senior citizens",
      "Awareness on rights, entitlements & government schemes",
      "Support for documentation: IDs, pensions & certificates",
      "Community paralegal volunteers in every cluster",
    ],
    stats: [
      { value: 3200, suffix: "+", label: "Cases guided" },
      { value: 210, suffix: "+", label: "Aid clinics" },
      { value: 75, suffix: "+", label: "Villages covered" },
    ],
    colorA: "#7C3AED",
    colorB: "#A78BFA",
  },
  {
    id: "livelihood",
    icon: "coins",
    title: "Livelihoods & Microfinance",
    short: "Women enterprises & self-help groups",
    tagline: "Small loans, big transformations.",
    image: "",
    gallery: [],
    points: [
      "Women self-help groups with savings & credit discipline",
      "Tailoring, food processing & handicraft micro-units",
      "Interest-friendly micro-loans with business mentoring",
      "Market linkage through fairs, stalls & online help",
    ],
    stats: [
      { value: 2400, suffix: "+", label: "Women entrepreneurs" },
      { value: 185, suffix: "", label: "Self-help groups" },
      { value: 98, suffix: "%", label: "Repayment rate" },
    ],
    colorA: "#D97706",
    colorB: "#FBBF24",
  },
];

export const GALLERY: { src: string; tag: string; title: string }[] = [];

export const TESTIMONIALS = [
  {
    name: "Meena Devi",
    role: "Tailoring Unit Graduate, SHG Leader",
    quote:
      "I had never stepped out to earn. Today my stitching unit supports my two daughters' school fees. The Foundation did not just give a machine — it gave me courage.",
    image: "",
  },
  {
    name: "Ramesh Kumar",
    role: "Parent, Learning Centre",
    quote:
      "My son could barely read in Class 4. Within a year at the evening centre he topped his class. The teachers treat every child like their own.",
    image: "",
  },
  {
    name: "Dr. Anita Sharma",
    role: "Volunteer Doctor, Health Camps",
    quote:
      "In 40 camps I have watched fear turn into trust. Elderly women who had never seen a doctor now come for regular check-ups. That is real transformation.",
    image: "",
  },
];

export const TIMELINE = [
  { year: "2016", title: "A promise named Veena", text: "Family-led weekend tuition for 18 children under a peepal tree — the seed of the Foundation." },
  { year: "2018", title: "First health camp", text: "120 villagers screened in a single day. Mobile health becomes our second pillar." },
  { year: "2020", title: "Standing with villages in crisis", text: "Ration kits, tele-counselling and study packs reach 6,000+ families during difficult months." },
  { year: "2022", title: "Five pillars formalised", text: "Health, Environment, Education, Legal Aid and Livelihoods unite under one mission." },
  { year: "2024", title: "Women-led enterprises bloom", text: "185 self-help groups and 12 tailoring micro-units cross 2,400 entrepreneurs." },
  { year: "2026", title: "Together for a Better Tomorrow", text: "60,000+ lives touched. And we are only getting started." },
];

export const STATS = [
  { value: 60000, suffix: "+", label: "Lives touched" },
  { value: 240, suffix: "+", label: "Villages reached" },
  { value: 185, suffix: "", label: "Women SHGs" },
  { value: 45000, suffix: "+", label: "Trees planted" },
];

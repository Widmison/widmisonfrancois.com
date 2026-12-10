export const siteConfig = {
  name: "Widmison Francois",
  monogram: "WF",
  title: "Full-Stack Software Engineer & Founder of Royol Technology",
  url: "https://widmisonfrancois.com",
  email: "hello@royoltechnology.com",
  phone: "+1 (844) 964-0507",
  phoneHref: "tel:+18449640507",
  location: "Port St. Lucie / South Florida, FL",
  status:
    "Available for Software, AI & Technical Projects • South Florida & Remote",
  githubUser: "Widmison",
  githubUrl: "https://github.com/Widmison",
  agencyUrl: "https://royoltechnology.com",
  clientPortalUrl: "https://client.royoltechnology.com",
  linksHubUrl: "https://links.royoltechnology.com",
  socialHandle: "@royoltechnology",
  languages: ["EN", "HT", "FR", "ES"] as const,
  knowsLanguage: ["en", "ht", "fr"] as const,
  sameAs: [
    "https://github.com/Widmison",
    "https://royoltechnology.com",
    "https://links.royoltechnology.com",
    "https://www.tiktok.com/@royoltechnology",
    "https://www.facebook.com/royoltechnology",
    "https://www.youtube.com/@royoltechnology",
    "https://www.instagram.com/royoltechnology",
  ],
  knowsAbout: [
    "Full-Stack Web Development",
    "Next.js",
    "TypeScript",
    "FastAPI",
    "AI Video Production",
    "Fiber-Optic Telecommunications",
    "Digital Marketing",
  ],
  jobTitle: "Full-Stack Software Engineer & Founder of Royol Technology",
  alumniOf: "Palm Beach State College",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Media", href: "#media" },
  { label: "Field Engineering", href: "#field" },
  { label: "Audio Lab", href: "#audio" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  headline:
    "Full-Stack Software Engineer, AI Media Director & Telecommunications Specialist.",
  subheadline:
    "Founder of Royol Technology. I architect production SaaS platforms, scale AI-driven media brands past 1,000,000+ followers, and engineer fiber-optic & low-voltage infrastructure across South Florida.",
  ctas: [
    { label: "Explore Featured Work", href: "#projects", variant: "primary" as const },
    {
      label: "GitHub (@Widmison)",
      href: "https://github.com/Widmison",
      variant: "secondary" as const,
      external: true,
    },
    {
      label: "Book a Project / Connect",
      href: "#contact",
      variant: "ghost" as const,
      action: "openContact" as const,
    },
  ],
};

export const impactStats = [
  {
    id: "audience",
    value: 1.01,
    suffix: "M+",
    decimals: 2,
    label: "Combined Social Audience",
    detail: "@royoltechnology",
  },
  {
    id: "platforms",
    value: 15,
    suffix: "+",
    decimals: 0,
    label: "Production Web & SaaS Platforms Shipped",
    detail: "Client & brand systems live",
  },
  {
    id: "telecom",
    value: 4,
    suffix: "+ Years",
    decimals: 0,
    label: "Enterprise Fiber-Optic & Telecom Field Engineering",
    detail: "AT&T Services, Inc.",
  },
  {
    id: "languages",
    value: 4,
    suffix: " Languages",
    decimals: 0,
    label: "Supported in Production Systems",
    detail: "EN · HT · FR · ES",
  },
] as const;

export type ProjectCategory =
  | "all"
  | "saas"
  | "ai"
  | "client";

export const projectFilters: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "saas", label: "SaaS & Full-Stack" },
  { id: "ai", label: "AI & Voice" },
  { id: "client", label: "Client Platforms & SEO" },
];

export type Project = {
  id: string;
  title: string;
  url?: string;
  badge: string;
  category: Exclude<ProjectCategory, "all">[];
  overview: string;
  engineering: string;
  stack: string[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "mex509",
    title: "Mex509 Logistics & Freight Platform",
    url: "https://mex509.com",
    badge: "Flagship Full-Stack SaaS",
    category: ["saas"],
    featured: true,
    overview:
      "End-to-end international and domestic shipping & logistics web platform serving US, Dominican Republic, and Caribbean cargo operations.",
    engineering:
      "Custom admin operations dashboard, zone-based air & ground freight calculators, mileage-based pickup fee estimators, dynamic per-pound/currency exchange pricing with manual admin fee overrides, 4-language localization (English, Haitian Creole, French, Spanish), automated WhatsApp routing, and OTP + Google authentication.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Auth/OTP",
      "WhatsApp Integration",
    ],
  },
  {
    id: "client-portal",
    title: "Royol Multi-Tenant Client & Retainer Portal",
    url: "https://client.royoltechnology.com",
    badge: "FinTech / Agency SaaS",
    category: ["saas", "client"],
    featured: true,
    overview:
      "Contract-first client onboarding, subscription billing, and monthly update quota management SaaS built for Royol Technology clients.",
    engineering:
      "3-stage onboarding gatekeeper (interactive plan selection & digital e-signature capture → automated PayPal Subscriptions REST API & Webhook billing activation → dynamic contract-locked monthly request slot dashboard with one-time PayPal add-on slot unlocks).",
    stack: [
      "Next.js App Router",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "PayPal Subscriptions & Orders API",
      "Resend",
    ],
  },
  {
    id: "vwa",
    title: "Vwa — Neural AI Voice Cloning & Audio Synthesis",
    badge: "AI Voice Architecture",
    category: ["ai"],
    featured: true,
    overview:
      "Custom voice-cloning and vocal synthesis platform engineered for creators and music producers.",
    engineering:
      "Built custom RVC (Retrieval-Based Voice Conversion) training and inference pipelines (Widmison_V1 and custom vocal models) bridging Applio, Google Colab GPU clusters, local Apple Silicon hardware acceleration, and a Python/FastAPI backend.",
    stack: [
      "Python",
      "FastAPI",
      "RVC / Applio",
      "PyTorch",
      "Next.js",
      "Apple Silicon ML",
    ],
  },
  {
    id: "godla",
    title: "Godla Plus Security",
    url: "https://godlaplussecurity.com",
    badge: "Web Platform & Domain Infrastructure",
    category: ["client"],
    overview:
      "Complete corporate platform redesign and custom domain email routing architecture for a professional security firm.",
    engineering:
      "Modern high-trust UI/UX, mobile performance optimization, SEO structuring, and custom domain mail delivery configuration (ImprovMX / Resend).",
    stack: ["Next.js", "Tailwind CSS", "SEO", "ImprovMX", "Resend"],
  },
  {
    id: "lucy",
    title: "Lucy Professional Cleaning Services",
    url: "https://lucyprofessionalcleaningservices.com",
    badge: "Web Platform & Paid Acquisition Engine",
    category: ["client"],
    overview:
      "Conversion-focused service website paired with full-funnel Google Ads lead generation.",
    engineering:
      "Built and launched the responsive web platform, engineered Google Ads search campaigns, and configured granular conversion tracking for inbound client leads.",
    stack: ["Next.js", "Google Ads", "Conversion Tracking", "SEO"],
  },
  {
    id: "links-migration",
    title: "Royol Links & Static Cloud Infrastructure Migration",
    url: "https://links.royoltechnology.com",
    badge: "Link Hub + Edge Migration",
    category: ["client", "saas"],
    overview:
      "Custom branded link-in-bio hub and cloud migration initiative moving 10+ client and brand properties off legacy shared hosting onto zero-cost, ultra-fast GitHub Pages & Vercel static edge repositories.",
    engineering:
      "Standardized static export pipelines, custom domains, CI/CD via GitHub Actions, and a branded links hub that consolidates social and service destinations for Royol Technology.",
    stack: ["GitHub Pages", "Vercel", "GitHub Actions", "Static Export", "DNS"],
  },
];

export const techStack = {
  frontend: [
    "Next.js (App Router)",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Framer Motion",
    "HTML5/CSS3",
  ],
  backend: [
    "Python",
    "FastAPI",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "PayPal APIs",
    "Stripe",
    "Twilio (SMS OTP & Toll-Free Voice)",
    "Resend",
    "ImprovMX",
  ],
  cloud: [
    "Vercel",
    "GitHub Pages",
    "GitHub Actions",
    "Google Ads & Conversion Tracking",
    "JSON-LD Technical SEO",
  ],
} as const;

export const githubFallback = {
  login: "Widmison",
  name: "Widmison Francois",
  html_url: "https://github.com/Widmison",
  public_repos: 12,
  followers: 8,
  following: 10,
  bio: "Full-Stack Software Engineer · Founder of Royol Technology",
  topLanguages: ["TypeScript", "JavaScript", "Python", "HTML/CSS"],
  repos: [
    {
      id: 1,
      name: "widmisonfrancois.com",
      description:
        "Personal portfolio — full-stack engineer, AI media, and telecom specialist.",
      html_url: "https://github.com/Widmison",
      stargazers_count: 0,
      forks_count: 0,
      language: "TypeScript",
      updated_at: "2026-03-01T00:00:00Z",
      topics: ["portfolio", "nextjs", "typescript"],
    },
    {
      id: 2,
      name: "royol-client-portal",
      description:
        "Multi-tenant retainer portal with PayPal subscriptions and contract-locked request slots.",
      html_url: "https://github.com/Widmison",
      stargazers_count: 0,
      forks_count: 0,
      language: "TypeScript",
      updated_at: "2025-12-01T00:00:00Z",
      topics: ["saas", "paypal", "prisma"],
    },
    {
      id: 3,
      name: "mex509-platform",
      description:
        "International logistics SaaS with multi-currency freight calculators and 4-language localization.",
      html_url: "https://github.com/Widmison",
      stargazers_count: 0,
      forks_count: 0,
      language: "TypeScript",
      updated_at: "2025-11-15T00:00:00Z",
      topics: ["logistics", "nextjs", "i18n"],
    },
    {
      id: 4,
      name: "vwa-voice",
      description:
        "Neural voice cloning pipelines bridging RVC/Applio, Colab GPUs, and Apple Silicon.",
      html_url: "https://github.com/Widmison",
      stargazers_count: 0,
      forks_count: 0,
      language: "Python",
      updated_at: "2025-10-20T00:00:00Z",
      topics: ["rvc", "fastapi", "ai-audio"],
    },
  ],
};

export const mediaPlatforms = [
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@royoltechnology",
    followers: "650,000+",
    metricLabel: "followers",
    url: "https://www.tiktok.com/@royoltechnology",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "@royoltechnology",
    followers: "258,000+",
    metricLabel: "followers",
    url: "https://www.facebook.com/royoltechnology",
  },
  {
    id: "youtube",
    name: "YouTube",
    handle: "@royoltechnology",
    followers: "93,000+",
    metricLabel: "subscribers",
    url: "https://www.youtube.com/@royoltechnology",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@royoltechnology",
    followers: "16,000+",
    metricLabel: "followers",
    url: "https://www.instagram.com/royoltechnology",
  },
] as const;

export const featuredSeries = [
  {
    id: "zonyon-s1",
    title: "Zonyon — Season 1",
    detail:
      "The original Haitian AI comedy series that launched the franchise — creator, writer, and director.",
    viewsLabel: "28K+ views",
    episodesLabel: "Season 1 episodes",
    href: "https://www.youtube.com/watch?v=faRwXBE_PHM",
    platform: "YouTube",
    thumbnailId: "faRwXBE_PHM",
  },
  {
    id: "zonyon-s2",
    title: "Zonyon — Season 2",
    detail:
      "Full Season 2 playlist — the breakout run of the official animated comedy series on YouTube.",
    viewsLabel: "46K+ on Ep. 1",
    episodesLabel: "61 episodes",
    href: "https://www.youtube.com/playlist?list=PLkkIXiTiQvHyVP_mGgRlO-B7LHnqcKW15",
    platform: "YouTube",
    thumbnailId: "Hmxt5IM2I2g",
  },
  {
    id: "zonyon-s3",
    title: "Zonyon — Season 3",
    detail:
      "Watch every Season 3 episode in order — the latest chapter of Zonyon under @royoltechnology.",
    viewsLabel: "19K+ on Ep. 29",
    episodesLabel: "39 episodes",
    href: "https://www.youtube.com/playlist?list=PLas4k3SH7-q8",
    platform: "YouTube",
    thumbnailId: "Oyjz6122cRY",
  },
  {
    id: "tichef",
    title: "Ti Chèf",
    detail:
      "AI comedy series — open the full Ti Chèf playlist and watch every episode.",
    viewsLabel: "Full playlist",
    episodesLabel: "All episodes",
    href: "https://www.youtube.com/playlist?list=PLkkIXiTiQvHz_iFu8cNF9OVa4dtumrMy1",
    platform: "YouTube",
    thumbnailId: "whzAGDFgIHQ",
  },
] as const;

export const aiPipeline = [
  "Google Veo 3 / 3.1",
  "Google Flow",
  "Gemini Flash Image",
  "Fliki AI",
  "Final Cut Pro",
  "CapCut Desktop",
] as const;

export const fieldEngineering = {
  att: {
    title: "Enterprise Fiber-Optic & Telecom Experience",
    body: "Wire Technician at AT&T Services, Inc. in Florida (nearly 4 years tenure)—installing, testing, splicing, and repairing residential and commercial fiber-optic internet, IPTV, and digital phone networks.",
  },
  royolField: {
    title: "Royol Technology Low-Voltage Field Services",
    body: "Commercial and residential security camera installations (IP/CCTV), precision wall TV mounting, network cabling, and DirecTV installation & repair across Florida.",
  },
  audio: {
    title: "Music Production & Sound Design Lab",
    body: "Producer of modern Konpa, Gouyad, Zouk, Afro-Soul, and Drill in FL Studio and Spectrasonics Omnisphere (custom gliding analog synth lead patch design, multilingual songwriting, and AI audio model experimentation).",
  },
};

export const timeline = [
  {
    period: "2023",
    title: "Palm Beach State College",
    detail:
      "Computer Programming Certificate (Graduated 2023) & Associate Degree studies.",
  },
  {
    period: "2022 – Present",
    title: "AT&T Services, Inc.",
    detail:
      "Wire Technician — Fiber-Optic & Telecom Systems. Field engineering across residential and commercial networks in Florida.",
  },
  {
    period: "Founder",
    title: "Royol Technology",
    detail:
      "Founder, Full-Stack Engineer & Creative Director — scaled to 1M+ followers and 15+ deployed client platforms at royoltechnology.com.",
    url: "https://royoltechnology.com",
  },
] as const;

export const contactServices = [
  "Full-Stack Web/App Development",
  "AI Video & Brand Sponsorships",
  "South Florida Low-Voltage Technical Installations",
] as const;

export const contactLinks = [
  { label: "Website", href: "https://widmisonfrancois.com" },
  { label: "Agency", href: "https://royoltechnology.com" },
  { label: "Client Portal", href: "https://client.royoltechnology.com" },
  { label: "Social Hub", href: "https://links.royoltechnology.com" },
  { label: "GitHub", href: "https://github.com/Widmison" },
] as const;

export function buildJsonLd() {
  const personId = `${siteConfig.url}/#person`;
  const orgId = `${siteConfig.url}/#organization`;
  const websiteId = `${siteConfig.url}/#website`;
  const profileId = `${siteConfig.url}/#profile`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: siteConfig.url,
        jobTitle: siteConfig.jobTitle,
        description: hero.subheadline,
        email: siteConfig.email,
        telephone: siteConfig.phoneHref.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Port St. Lucie",
          addressRegion: "FL",
          addressCountry: "US",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: siteConfig.alumniOf,
        },
        knowsLanguage: [...siteConfig.knowsLanguage],
        knowsAbout: [...siteConfig.knowsAbout],
        sameAs: [...siteConfig.sameAs],
        worksFor: { "@id": orgId },
        founder: { "@id": orgId },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: "Royol Technology",
        url: siteConfig.agencyUrl,
        founder: { "@id": personId },
        sameAs: [
          siteConfig.agencyUrl,
          siteConfig.linksHubUrl,
          siteConfig.clientPortalUrl,
          "https://www.tiktok.com/@royoltechnology",
          "https://www.facebook.com/royoltechnology",
          "https://www.youtube.com/@royoltechnology",
          "https://www.instagram.com/royoltechnology",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: `${siteConfig.name} — Portfolio`,
        description: hero.subheadline,
        publisher: { "@id": personId },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: siteConfig.url,
        name: `${siteConfig.name} | ${siteConfig.title}`,
        description: hero.subheadline,
        mainEntity: { "@id": personId },
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
      },
    ],
  };
}

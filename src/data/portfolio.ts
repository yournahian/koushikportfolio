export type RoleCategory =
  | "Moderator"
  | "Community Manager"
  | "Ambassador"
  | "Team Member";

export interface ProjectItem {
  id: string;
  num: string;
  name: string;
  role: string;
  category: RoleCategory;
  sector: string;
  summary: string;
  highlights: string[];
  logo: string;
  logoBg: string;
  logoPadding?: string;
  cardTint: string;
  website: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Koushik Nir",
  displayName: "KOUSHIK NIR",
  handle: "@AhmedNir",
  avatar: "/avatar.jpg",
  title: "Web3 Community Moderator & Manager",
  experience: "3–4 Years",
  availability: "Available for Web3 Roles",
  summary:
    "Dedicated Web3 Community Moderator with 3–4 years of experience supporting blockchain communities across Discord, Telegram, and X. Passionate about community growth, moderation, user support, and creating safe, engaging environments with a strong understanding of Web3 ecosystems and community operations.",
  objective:
    "Seeking a Web3 Community Moderator or Community Manager role where I can contribute my moderation experience, communication skills, and passion for building active, safe, and engaged blockchain communities.",
  contacts: {
    email: "koushiknir5@gmail.com",
    x: "@AhmedNir",
    xUrl: "https://x.com/AhmedNir",
    discord: "koushik03629",
    telegram: "@Koushiknir",
    telegramUrl: "https://t.me/koushiknir",
  },
};

export const CORE_SKILLS: string[] = [
  "Web3 Community Moderation",
  "Community Management",
  "Discord Moderation",
  "Telegram Moderation",
  "Community Growth",
  "User Support",
  "Conflict Resolution",
  "Scam Prevention",
  "Community Engagement",
  "Event Hosting",
  "Team Collaboration",
  "Blockchain & Web3",
];

export const LANGUAGES: { name: string; native: string; level: string }[] = [
  { name: "Bangla", native: "Bengali", level: "Native" },
  { name: "English", native: "English", level: "Fluent" },
  { name: "Hindi", native: "हिन्दी", level: "Fluent" },
  { name: "Urdu", native: "اردو", level: "Conversational" },
];

export const PLATFORMS_TOOLS: string[] = [
  "Discord",
  "Telegram",
  "X (Twitter)",
  "Notion",
  "Google Workspace",
  "Canva",
  "GitBook",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "rialo",
    num: "01",
    name: "Rialo",
    role: "Reg. Moderator",
    category: "Moderator",
    sector: "Layer 1 Blockchain",
    summary:
      "Managed regional community channels, localized core updates, resolved technical queries, and drove regional contributor growth.",
    highlights: ["Regional Lead", "Localized Updates", "Contributor Growth"],
    logo: "/logos/rialo.jpg",
    logoBg: "bg-[#ebe5d9]",
    cardTint: "#d3e8d6",
    website: "https://rialo.io",
    featured: true,
  },
  {
    id: "sleepagotchi",
    num: "02",
    name: "Sleepagotchi",
    role: "Moderator",
    category: "Moderator",
    sector: "Web3 Wellness & AI",
    summary:
      "Maintained a welcoming, scam-free community environment, assisted users with app mechanics, and supported campaign activations.",
    highlights: ["24/7 Chat Moderation", "App Support", "Anti-Scam Defense"],
    logo: "/logos/sleepagotchi.jpg",
    logoBg: "bg-[#24134a]",
    cardTint: "#cfe3f2",
    website: "https://sleepagotchi.com",
    featured: true,
  },
  {
    id: "goldfish",
    num: "03",
    name: "Goldfish",
    role: "Moderator",
    category: "Moderator",
    sector: "Gold-Backed RWA",
    summary:
      "Educated community members on gold-backed token mechanics, neutralized phishing attempts, and kept chat channels active.",
    highlights: ["RWA Education", "Phishing Defense", "Active Engagement"],
    logo: "/logos/goldfish.svg",
    logoBg: "bg-[#111015]",
    logoPadding: "p-2.5",
    cardTint: "#f1e2c9",
    website: "https://goldfishgold.com",
    featured: true,
  },
  {
    id: "mmix",
    num: "04",
    name: "MMIX",
    role: "Moderator",
    category: "Moderator",
    sector: "RWA Layer 1 Network",
    summary:
      "Oversaw daily Discord & Telegram moderation, enforced community guidelines, and coordinated real-time member support.",
    highlights: ["Daily Moderation", "Ticket Triage", "Community Safety"],
    logo: "/logos/mmix.jpg",
    logoBg: "bg-[#6d0b1a]",
    cardTint: "#f6d2c2",
    website: "https://mmix.io",
    featured: true,
  },
  {
    id: "crsh-market",
    num: "05",
    name: "CRSH Market",
    role: "Moderator",
    category: "Moderator",
    sector: "Web3 Prediction Market",
    summary:
      "Moderated live community channels, supported users during market events, and maintained safe, high-energy discussions.",
    highlights: ["Event Moderation", "User Support", "Scam Prevention"],
    logo: "/logos/crsh-market.jpg",
    logoBg: "bg-[#4f00b5]",
    cardTint: "#cfe3f2",
    website: "https://www.crshmarket.com",
  },
  {
    id: "lys-lab",
    num: "06",
    name: "Lys Lab",
    role: "Moderator",
    category: "Moderator",
    sector: "Solana Data & AI Layer",
    summary:
      "Supported builders and community members, resolved technical questions, and kept Discord and Telegram channels organized.",
    highlights: ["Builder Support", "Discord Ops", "Channel Hygiene"],
    logo: "/logos/lys-lab.jpg",
    logoBg: "bg-[#0a0b12]",
    cardTint: "#ece9e3",
    website: "https://lyslabs.ai",
  },
  {
    id: "springx",
    num: "07",
    name: "SpringX",
    role: "Ambassador",
    category: "Ambassador",
    sector: "Web3 Accelerator",
    summary:
      "Amplified cohort launches, created educational threads on X, and connected builders and founders to the SpringX ecosystem.",
    highlights: ["Ecosystem Advocacy", "X Content", "Founder Network"],
    logo: "/logos/springx.ico",
    logoBg: "bg-white",
    logoPadding: "p-1.5",
    cardTint: "#f6d2c2",
    website: "https://www.springx.net",
  },
  {
    id: "agentics-credit",
    num: "08",
    name: "Agentics Credit",
    role: "Moderator",
    category: "Moderator",
    sector: "AI & Autonomous Credit",
    summary:
      "Guided early adopters through AI credit scoring workflows, collected product feedback, and kept discussions constructive.",
    highlights: ["Early Adopter Support", "Feedback Loop", "Channel Hygiene"],
    logo: "/logos/agentics-credit.jpg",
    logoBg: "bg-[#0a1314]",
    cardTint: "#d3e8d6",
    website: "https://agentics.credit",
  },
  {
    id: "flowstate",
    num: "09",
    name: "flowstate",
    role: "Moderator",
    category: "Moderator",
    sector: "Public Goods & Streaming",
    summary:
      "Facilitated builder discussions, helped grantees navigate streaming funding tools, and safeguarded community spaces.",
    highlights: ["Builder Support", "Grant Guidance", "Safe Discussions"],
    logo: "/logos/flowstate.jpg",
    logoBg: "bg-[#005b7f]",
    cardTint: "#cfe3f2",
    website: "https://flowstate.network",
  },
  {
    id: "stake-my-gold",
    num: "10",
    name: "Stake my Gold",
    role: "Moderator",
    category: "Moderator",
    sector: "Tokenized Gold Staking",
    summary:
      "Handled staking support tickets, prevented FUD and impersonation scams, and fostered long-term holder confidence.",
    highlights: ["Staking Tickets", "Anti-Impersonation", "Holder Trust"],
    logo: "/logos/stake-my-gold.jpg",
    logoBg: "bg-[#f2f4f8]",
    cardTint: "#ece9e3",
    website: "https://stakemygold.com",
  },
  {
    id: "moviton",
    num: "11",
    name: "MovitOn",
    role: "Moderator",
    category: "Moderator",
    sector: "Web3 P2P Logistics",
    summary:
      "Supported P2P community onboarding, moderated live AMA sessions, and escalated user issues directly to the core team.",
    highlights: ["AMA Moderation", "Core Team Bridge", "Onboarding"],
    logo: "/logos/moviton.jpg",
    logoBg: "bg-[#0e0e0e]",
    cardTint: "#f1e2c9",
    website: "https://moviton.com",
  },
  {
    id: "qwertiai",
    num: "12",
    name: "QwertiAI",
    role: "Ambassador",
    category: "Ambassador",
    sector: "DeFAI & Trading Terminal",
    summary:
      "Drove brand awareness through X content, community referrals, and active advocacy across Web3 trading circles.",
    highlights: ["Brand Awareness", "Community Referrals", "DeFAI Advocacy"],
    logo: "/logos/qwaity.png",
    logoBg: "bg-white",
    logoPadding: "p-2",
    cardTint: "#f6d2c2",
    website: "https://qwerti.ai",
  },
  {
    id: "ababil-pay",
    num: "13",
    name: "Ababil Pay",
    role: "Team Member",
    category: "Team Member",
    sector: "AI & USDC Payments",
    summary:
      "Collaborated with the core team on community operations, user onboarding, and ecosystem growth initiatives.",
    highlights: ["Team Collaboration", "Community Ops", "Ecosystem Growth"],
    logo: "/logos/ababil-pay.jpg",
    logoBg: "bg-white",
    logoPadding: "p-1",
    cardTint: "#d3e8d6",
    website: "https://ababilpay.com",
  },
  {
    id: "achswap",
    num: "14",
    name: "AchSwap",
    role: "Community Manager / Admin",
    category: "Community Manager",
    sector: "DeFi DEX & Liquidity",
    summary:
      "Led end-to-end community operations, announcements, user onboarding, and engagement campaigns across Discord and Telegram.",
    highlights: ["Discord & TG Admin", "Campaign Operations", "User Onboarding"],
    logo: "/logos/achswap.jpg",
    logoBg: "bg-[#003a8c]",
    cardTint: "#cfe3f2",
    website: "https://trade.achswap.app",
  },
];

export const CAPABILITIES = [
  {
    num: "01",
    title: "Discord & TG Moderation",
    short: "24/7 Protection",
    tint: "#cfe3f2",
    description:
      "Zero-tolerance defense against wallet drainers, fake mints, and impersonator bots while keeping chats genuinely warm, fast, and helpful.",
    points: [
      "Instant raid & phishing neutralization",
      "Structured ticket triage & escalation",
      "Calm, human de-escalation during high volatility",
    ],
  },
  {
    num: "02",
    title: "Community Management",
    short: "Full Operations",
    tint: "#d3e8d6",
    description:
      "End-to-end server architecture, role permissions, weekly AMA programming, and engagement loops that retain holders beyond airdrop season.",
    points: [
      "Discord server setup, bots & security hardening",
      "Announcements, campaigns & community events",
      "Daily sentiment reporting to core founders",
    ],
  },
  {
    num: "03",
    title: "Regional Moderation",
    short: "Local Growth",
    tint: "#f1e2c9",
    description:
      "Turning global Layer-1 and protocol announcements into clear, culturally resonant regional communities with high daily participation.",
    points: [
      "Fluent in Bangla, English, Hindi & Urdu",
      "Regional onboarding & contributor nurturing",
      "Direct bridge between local users and core team",
    ],
  },
  {
    num: "04",
    title: "Ambassador & Advocacy",
    short: "Organic Reach",
    tint: "#f6d2c2",
    description:
      "Authentic X threads, ecosystem referrals, and grassroots community momentum that bring real builders and traders to your protocol.",
    points: [
      "Educational X threads & launch amplification",
      "High-signal community referrals & partnerships",
      "Active representation across Web3 spaces",
    ],
  },
];

export const PROCESS_PHASES = [
  {
    phase: "01",
    weeks: "W1 – W2",
    wEnd: 2,
    title: "Audit & Security Hardening",
    summary:
      "Review Discord/Telegram permissions, lock down webhooks, configure anti-raid bots, and document clear FAQ + escalation playbooks.",
  },
  {
    phase: "02",
    weeks: "W3 – W5",
    wEnd: 5,
    title: "Daily Moderation & Trust Building",
    summary:
      "Establish fast response times, clean ticket resolution, active daily conversations, and zero-scam channel hygiene across time zones.",
  },
  {
    phase: "03",
    weeks: "W6 – W9",
    wEnd: 9,
    title: "Campaigns, AMAs & Regional Growth",
    summary:
      "Launch structured community quests, host live AMAs, activate regional contributors, and feed user insights back to the product team.",
  },
  {
    phase: "04",
    weeks: "W10 – W12+",
    wEnd: 12,
    title: "Launch / TGE & Long-Term Retention",
    summary:
      "Handle peak launch-day traffic smoothly, protect users from fake contract links, and transition hype into a durable core community.",
  },
];

export const FAQS = [
  {
    q: "What roles are you available for right now?",
    a: "I'm open to Web3 Moderator, Regional Moderator, Community Manager, and Ambassador roles — both part-time and full-time, across Discord, Telegram, and X.",
  },
  {
    q: "Which languages do you speak for regional moderation?",
    a: "I communicate fluently in Bangla (Bengali), English, Hindi, and Urdu — making it easy to support diverse global and South Asian Web3 communities.",
  },
  {
    q: "Which platforms and tools do you work with?",
    a: "Discord, Telegram, X (Twitter), Notion, Google Workspace, Canva, and GitBook — along with standard Web3 moderation bots and ticketing workflows.",
  },
  {
    q: "How fast can we get started?",
    a: "I can onboard within 24–48 hours. Send me a short message on Telegram (@Koushiknir), Discord (koushik03629), X (@AhmedNir), or email (koushiknir5@gmail.com).",
  },
];

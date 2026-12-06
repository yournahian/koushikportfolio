export type RoleCategory = "Moderator" | "Community Manager" | "Ambassador";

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
  firstName: "KOUSHIK",
  handle: "@AhmedNir",
  title: "Web3 Moderator · Community Manager · Ambassador",
  experience: "3–4 Years",
  availability: "Available for Web3 Roles",
  contacts: {
    email: "koushiknir5@gmail.com",
    x: "@AhmedNir",
    xUrl: "https://x.com/AhmedNir",
    discord: "koushik03629",
    telegram: "@koushiknir",
    telegramUrl: "https://t.me/koushiknir",
  },
};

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
    id: "springx",
    num: "05",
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
    num: "06",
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
    num: "07",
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
    num: "08",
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
    num: "09",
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
    id: "qwaity",
    num: "10",
    name: "Qwaity",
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
    id: "achswap",
    num: "11",
    name: "Achswap",
    role: "Community Manager",
    category: "Community Manager",
    sector: "DeFi DEX & Liquidity",
    summary:
      "Led end-to-end community operations, announcements, user onboarding, and engagement campaigns across Discord and Telegram.",
    highlights: ["Discord & TG Strategy", "Campaign Operations", "User Onboarding"],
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
      "Accurate localization of core updates",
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
    q: "How many years of Web3 experience do you have?",
    a: "I have 3–4 years of hands-on experience working directly with 11+ Web3 projects spanning Layer-1 chains (Rialo, MMIX), RWA protocols (Goldfish, Stake my Gold), Web3 wellness & AI (Sleepagotchi, Agentics Credit, Qwaity), DeFi DEXs (Achswap), and accelerators (SpringX).",
  },
  {
    q: "Which platforms and moderation tools do you manage?",
    a: "Discord (Carl-bot, Wick, Collab.Land, Guild.xyz, Ticket Tool, Dyno), Telegram (Rose, Safeguard, Combot), and X/Twitter for ambassador campaigns and community updates.",
  },
  {
    q: "How fast can we get started?",
    a: "I can onboard within 24–48 hours. Send me a short message on Telegram (@koushiknir), Discord (koushik03629), X (@AhmedNir), or email (koushiknir5@gmail.com).",
  },
];

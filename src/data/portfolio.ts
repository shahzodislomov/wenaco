export interface ChapterMeta {
  id: string;
  index: string;
  label: string;
  navTitle: string;
  corridorDepth: string;
  accent: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  location: string;
  dates: string;
  category: "Engineering" | "Security";
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: "Security Tooling" | "Full-Stack" | "3D & Creative";
  stack: string[];
  description: string;
  architecture: string[];
  repoUrl?: string;
  status: string;
}

export interface CertificateItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  kind: "Certification" | "Pro Lab" | "CTF Honor";
  accent: string;
  image?: string;
  details: string;
  tags: string[];
}

export interface CtfResult {
  event: string;
  subtitle: string;
  team: string;
  handle: string;
  rank: string;
  solves: string;
  points: string;
  dates: string;
}

export const PROFILE = {
  name: "Shahzod Islomov",
  handle: "wenaco",
  altHandle: "w3nac0",
  title: "Full-Stack Engineer & Penetration Tester",
  tagline:
    "Building resilient interfaces, zero-knowledge systems, and interactive 3D web experiences — then breaking them to make them stronger.",
  location: "Tashkent, Uzbekistan",
  availability: "Available for engineering & security engagements",
  email: "shahzodislomov39@gmail.com",
  phone: "+998 97 034 77 73",
  github: "https://github.com/shahzodislomov",
  linkedin: "https://www.linkedin.com/in/shahzodislomov",
  languages: [
    { name: "Uzbek", level: "Native" },
    { name: "English", level: "B2–C1" },
    { name: "Russian", level: "Working proficiency" },
  ],
  disclosureHighlight:
    "Bug Hunter & Security Researcher — responsible disclosures across programs including NASA VDP and BorgWarner VDP.",
  ctfTeams: ["HolyElite", "movrax60"],
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "top",
    index: "00",
    label: "Entry Corridor",
    navTitle: "Home",
    corridorDepth: "00.0m",
    accent: "#b9ff4a",
  },
  {
    id: "about",
    index: "01",
    label: "Profile & Doctrine",
    navTitle: "About",
    corridorDepth: "14.5m",
    accent: "#b9ff4a",
  },
  {
    id: "experience",
    index: "02",
    label: "Field & Engineering",
    navTitle: "Experience",
    corridorDepth: "29.0m",
    accent: "#38bdf8",
  },
  {
    id: "projects",
    index: "03",
    label: "Systems Built",
    navTitle: "Projects",
    corridorDepth: "43.5m",
    accent: "#5eead4",
  },
  {
    id: "ctf",
    index: "04",
    label: "CTF & Red Team",
    navTitle: "CTF",
    corridorDepth: "58.0m",
    accent: "#a78bfa",
  },
  {
    id: "certificates",
    index: "05",
    label: "Verified Credentials",
    navTitle: "Certificates",
    corridorDepth: "72.5m",
    accent: "#b9ff4a",
  },
  {
    id: "contact",
    index: "06",
    label: "Uplink Terminal",
    navTitle: "Contact",
    corridorDepth: "87.0m",
    accent: "#38bdf8",
  },
];

export const SKILLS = [
  {
    group: "Frontend & WebGL",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Three.js / WebGL",
      "Tailwind CSS",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query",
    ],
  },
  {
    group: "Backend & Data",
    items: [
      "Node.js",
      "Express.js",
      "Nest.js",
      "FastAPI",
      "PostgreSQL / Prisma",
      "MongoDB / Mongoose",
      "Redis",
      "WebSockets & JWT",
    ],
  },
  {
    group: "Offensive Security",
    items: [
      "OWASP Top 10",
      "Active Directory & AD CS",
      "Burp Suite",
      "BloodHound & Impacket",
      "Certipy & Kerberos",
      "Linux / Windows PrivEsc",
      "Python & Bash Automation",
      "Cloud Security (AWS/Azure/GCP)",
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "tenzorsoft",
    role: "Frontend Developer",
    org: "TenzorSoft",
    location: "Tashkent, Uzbekistan",
    dates: "2026",
    category: "Engineering",
    summary:
      "Shipped enterprise web applications spanning reusable component systems, API integration, and QA delivery.",
    highlights: [
      "Developed frontend and backend features with modular, reusable UI architecture and clear technical documentation.",
      "Integrated third-party APIs and partnered closely with QA engineers to resolve defects in enterprise releases.",
    ],
  },
  {
    id: "pentester-bounty",
    role: "Bug Hunter & Penetration Tester",
    org: "Self-Directed / Bug Bounty & VDPs",
    location: "Remote",
    dates: "2025 – Present",
    category: "Security",
    summary:
      "Active bug hunter conducting authorized web, API, and business-logic security assessments with responsible disclosure.",
    highlights: [
      "Submitted valid security findings to Vulnerability Disclosure Programs (e.g., NASA VDP and BorgWarner VDP) with clear reproduction steps and remediation guidance.",
      "Assesses injection, authentication, authorization (IDOR/RBAC), and configuration flaws guided by OWASP Top 10.",
      "Builds Python and Bash automation scripts for reconnaissance and testing across Web, Linux, Windows, and Active Directory.",
    ],
  },
  {
    id: "htb-labs",
    role: "Offensive Security & Red Team Labs",
    org: "Hack The Box & Offensive Security",
    location: "Hands-on Labs",
    dates: "2025 – Present",
    category: "Security",
    summary:
      "Deep practical adversary emulation across enterprise Active Directory, DevOps pipelines, and hardened hosts.",
    highlights: [
      "Practiced end-to-end enumeration, exploitation, pivoting, lateral movement, and C2 operations.",
      "Analyzed Kerberos, NTLM, and AD CS attack paths with Burp Suite, Nmap, BloodHound, Certipy, Impacket, and Wireshark.",
    ],
  },
  {
    id: "independent-dev",
    role: "Software Developer",
    org: "Independent & Product Engineering",
    location: "Remote",
    dates: "Earlier experience",
    category: "Engineering",
    summary:
      "Built full-stack web products with encrypted storage, role-based access control, and interactive 3D interfaces.",
    highlights: [
      "Designed frontend and backend features, RESTful contracts, and database schemas for production-minded web apps.",
      "Maintained clean specifications and accessible UI patterns across projects.",
    ],
  },
];

export const EDUCATION = [
  {
    title: "Junior Frontend Developer",
    place: "Astrum IT Academy, Tashkent",
    dates: "2024 – 2025",
    notes: "Modern React, TypeScript, state management, and full-stack web fundamentals.",
  },
  {
    title: "Offensive Security & Penetration Testing",
    place: "Hack The Box Academy & CyberWarFare Labs",
    dates: "2025 – Present",
    notes: "CPTS, CJCA, HTB Mini Pro Labs (Puppet), CRTA, and Cloud Security Fundamentals.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "vulntrack",
    title: "VulnTrack",
    tagline: "Vulnerability triage, assignment & remediation platform",
    category: "Security Tooling",
    stack: ["Next.js", "Express", "TypeScript", "Zod", "MongoDB"],
    description:
      "Structured vulnerability management workspace tracking security findings from discovery through triage, ownership, and verified fix.",
    architecture: [
      "Strict shared Zod contracts decoupling the Next.js App Router UI from the Express API boundary.",
      "Designed for organization-scoped RBAC, audit trails, and security reporting.",
    ],
    repoUrl: "https://github.com/shahzodislomov/vulntrack",
    status: "Open Source",
  },
  {
    id: "deleto",
    title: "DELE.TO",
    tagline: "Zero-knowledge encrypted secret & file sharing",
    category: "Full-Stack",
    stack: ["Next.js", "TypeScript", "Redis", "Web Crypto API"],
    description:
      "Ephemeral secret sharing where plaintext never touches the server — encrypted client-side with AES-256-GCM and URL-fragment keys.",
    architecture: [
      "Client-side key generation and AES-256-GCM encryption via native browser Web Crypto API.",
      "Hash-fragment key isolation prevents secret transmission in HTTP requests or server logs; TTL enforced in Redis.",
    ],
    status: "Featured Build",
  },
  {
    id: "bluepeak",
    title: "BluePeak Logistics",
    tagline: "Interactive 3D logistics interface & telemetry UI",
    category: "3D & Creative",
    stack: ["React", "TypeScript", "Three.js", "WebGL"],
    description:
      "Modern logistics dashboard combining real-time Three.js spatial components with high-contrast data visualization and animated workflows.",
    architecture: [
      "Interactive 3D WebGL scene integrated alongside structured operational forms and telemetry charts.",
      "Responsive layout engineered for smooth frame pacing without blocking user input.",
    ],
    status: "Featured Build",
  },
  {
    id: "educrm",
    title: "EduCRM",
    tagline: "Multi-role education operations platform",
    category: "Full-Stack",
    stack: ["Next.js", "Django REST", "PostgreSQL", "JWT"],
    description:
      "End-to-end academy management platform covering courses, role-based access control, assignments, notifications, and invoicing.",
    architecture: [
      "Next.js frontend backed by Django REST Framework and PostgreSQL relational schema.",
      "JWT authentication and role-scoped authorization across admin, mentor, and student views.",
    ],
    status: "Production System",
  },
  {
    id: "ai-chatbot",
    title: "Local AI Chatbot",
    tagline: "Privacy-first LLM workspace powered by Ollama & ChromaDB",
    category: "Full-Stack",
    stack: ["React", "FastAPI", "Ollama", "ChromaDB", "Docker"],
    description:
      "100% local AI assistant with persistent vector memory, explicit CORS origin boundaries, and zero external telemetry.",
    architecture: [
      "FastAPI backend orchestrating local Ollama inference and ChromaDB semantic context retrieval.",
      "Environment-backed security config with verified Docker and frontend production builds.",
    ],
    repoUrl: "https://github.com/shahzodislomov/ai-chatbot-app",
    status: "Open Source",
  },
  {
    id: "ingame",
    title: "ingame",
    tagline: "Full-featured digital game marketplace",
    category: "Full-Stack",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    description:
      "Team-engineered storefront featuring catalog search, cart & checkout, wishlists, user ratings, and admin management workflows.",
    architecture: [
      "Modular React component library with accessible keyboard navigation and responsive product grids.",
    ],
    status: "Team Build",
  },
  {
    id: "pentest-lab",
    title: "Pentest Lab & Dev Toolbox",
    tagline: "Defensive log analysis & strict CLI developer utilities",
    category: "Security Tooling",
    stack: ["Python", "TypeScript", "Vitest", "Ruff"],
    description:
      "Privacy-aware SSH authentication log analyzer and strict typed developer CLI utilities (canonical Base64, JSON formatting).",
    architecture: [
      "Redacts sensitive IP telemetry by default with deterministic, zero-network fixture testing.",
    ],
    repoUrl: "https://github.com/shahzodislomov/pentest-lab",
    status: "Open Source",
  },
];

export const CTF_RESULTS: CtfResult[] = [
  {
    event: "Hack The Box Holmes CTF 2026",
    subtitle: "The Reichenbach Directive",
    team: "HolyElite · movrax60",
    handle: "wenaco",
    rank: "136th / 5,637",
    solves: "111 / 111",
    points: "8,725",
    dates: "17–21 Sep 2026",
  },
  {
    event: "HTB Cyber Apocalypse CTF 2026",
    subtitle: "The Salt Crown",
    team: "HolyElite · movrax60",
    handle: "wenaco",
    rank: "280th / 6,744",
    solves: "84 / 136",
    points: "46,300",
    dates: "24–29 Jul 2026",
  },
  {
    event: "Pointer Overflow CTF 2026",
    subtitle: "UWSP Cybersecurity Division",
    team: "Individual",
    handle: "w3nac0",
    rank: "Authenticated Solver",
    solves: "Verified Solver",
    points: "POCTF-2026-01155",
    dates: "Sep – Dec 2026",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cpts",
    code: "CPTS",
    title: "Certified Penetration Testing Specialist",
    issuer: "Hack The Box",
    date: "24 Jun 2026",
    credentialId: "HTBCERT-EEF7C3B1C9",
    kind: "Certification",
    accent: "#a855f7",
    image: "/certificates/cpts.png",
    details:
      "Hands-on multi-day practical penetration testing certification covering web exploitation, Active Directory attack paths, pivoting, Linux/Windows privilege escalation, and executive/technical reporting.",
    tags: ["Active Directory", "Web AppSec", "Pivoting", "Reporting"],
  },
  {
    id: "puppet",
    code: "PUPPET",
    title: "HTB Mini Pro Labs: Puppet",
    issuer: "Hack The Box",
    date: "27 May 2026",
    credentialId: "HTBCERT-6307819ACE",
    kind: "Pro Lab",
    accent: "#f59e0b",
    image: "/certificates/puppet.png",
    details:
      "10 CPE credits lab completion covering Active Directory enumeration & attacks, exploiting DevOps infrastructure, lateral movement, local privilege escalation, and C2 operations.",
    tags: ["DevOps Exploitation", "C2 Operations", "AD Attacks", "10 CPE"],
  },
  {
    id: "csf",
    code: "CSF",
    title: "Certified Cloud Security Fundamentals",
    issuer: "CyberWarFare Labs",
    date: "27 Nov 2026",
    credentialId: "CSF-6b096405ee190b6314d3a676",
    kind: "Certification",
    accent: "#22c55e",
    image: "/certificates/csf.png",
    details:
      "Practical cloud security examination covering identity, IAM misconfigurations, and multi-cloud offensive/defensive concepts across AWS, Azure, and GCP.",
    tags: ["AWS", "Azure", "GCP", "Cloud IAM"],
  },
  {
    id: "cjca",
    code: "CJCA",
    title: "Certified Junior Cybersecurity Associate",
    issuer: "Hack The Box",
    date: "26 Jan 2026",
    credentialId: "HTBCERT-E31ADA9AC7",
    kind: "Certification",
    accent: "#38bdf8",
    image: "/certificates/cjca.png",
    details:
      "Foundational offensive and defensive cybersecurity certification validating vulnerability assessment, network analysis, and incident investigation fundamentals.",
    tags: ["Security Analysis", "Enumeration", "Incident Triage"],
  },
  {
    id: "crta",
    code: "CRTA",
    title: "Certified Red Team Analyst",
    issuer: "CyberWarFare Labs",
    date: "2026",
    credentialId: "Verified on Resume",
    kind: "Certification",
    accent: "#fb7185",
    image: "/certificates/crta.png",
    details:
      "Practical adversary simulation and red-team operations certification focused on Active Directory enumeration, lateral movement, and domain compromise.",
    tags: ["Red Team", "Active Directory", "Adversary Emulation"],
  },
  {
    id: "holmes",
    code: "HOLMES '26",
    title: "HTB Holmes CTF 2026 — 111/111 Solved",
    issuer: "Hack The Box",
    date: "21 Sep 2026",
    credentialId: "Team HolyElite · Rank 136 / 5,637",
    kind: "CTF Honor",
    accent: "#38bdf8",
    image: "/certificates/holmes-2026.png",
    details:
      "Full challenge clear (111/111 solved, 8,725 points) with team HolyElite under handle wenaco, placing top 2.5% out of 5,637 global teams.",
    tags: ["111/111 Clear", "DFIR & Forensics", "Top 2.5%"],
  },
  {
    id: "cyber-apoc",
    code: "CA CTF '26",
    title: "HTB Cyber Apocalypse 2026: The Salt Crown",
    issuer: "Hack The Box",
    date: "29 Jul 2026",
    credentialId: "Team HolyElite · Rank 280 / 6,744",
    kind: "CTF Honor",
    accent: "#b9ff4a",
    image: "/certificates/cyber-apocalypse-2026.png",
    details:
      "Solved 84 of 136 challenges (46,300 points) with team HolyElite as wenaco, finishing 280th out of 6,744 competing teams worldwide.",
    tags: ["84/136 Solved", "46,300 pts", "Top 4.2%"],
  },
  {
    id: "poctf",
    code: "POCTF '26",
    title: "Pointer Overflow CTF 2026",
    issuer: "UWSP Cybersecurity Division",
    date: "03 Oct 2026",
    credentialId: "POCTF-2026-01155",
    kind: "CTF Honor",
    accent: "#eab308",
    image: "/certificates/poctf-2026.png",
    details:
      "Authenticated participant and solver certificate under handle w3nac0 from University of Wisconsin–Stevens Point Center for Cybersecurity Studies.",
    tags: ["Participant + Solver", "w3nac0", "UWSP"],
  },
];

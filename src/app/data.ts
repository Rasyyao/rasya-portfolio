// ─── All portfolio content lives here — edit freely ──────────────────────────

// ── Types ─────────────────────────────────────────────────────────────────────

export type Project = {
  id: string
  name: string
  tagline: string
  description: string
  longDescription: string
  tech: string[]
  url: string
  github: string
  year: string
  featured: boolean
  role: string
  duration: string
  challenge: string
  solution: string
  impact: string
  screenshotCount: number
  category: 'product' | 'brand' | 'play' | 'client'
  image?: string
}

export type Achievement = {
  year: string
  title: string
  detail: string
  tag: string
}

export type WorkItem = {
  logo: string
  logoClass: 'c-coral' | 'c-ink' | 'c-sunny' | 'c-white' | ''
  role: string
  company: string
  dates: string
  current: boolean
  blurb: string
  stack: string[]
}

export type EducationItem = {
  logo: string
  logoClass: 'c-coral' | 'c-ink' | 'c-sunny' | 'c-white' | ''
  role: string
  company: string
  dates: string
  blurb: string
  stack: string[]
}

export type ContactChannel = {
  ic: string
  label: string
  value: string
  href: string
  bg: string
  color: string
}

export type ServiceCard = {
  num: string
  ttl: string
  sub: string
  bg: string
}

// ── Nav ───────────────────────────────────────────────────────────────────────

export const NAV = {
  brand: 'RASYA',
  links: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'CV' },
    { id: 'projects', label: 'Projects' },
    { id: 'achievements', label: 'Wins' },
  ] as { id: string; label: string }[],
  cta: { label: 'Contact →', href: '#contact' },
}

// ── Hero ──────────────────────────────────────────────────────────────────────

export const HERO = {
  eyebrow: 'portfolio / 2026',
  line1: 'Software',
  line2: 'Engineer',   // gets the colour-swap effect
  line3: '& AI/ML.', // gets the underline
  description: 'I\'m Rasya — a Software Engineer & ML Enthusiast from Purwokerto. I build full-stack web apps, mobile systems, and AI-powered tools for real clients.',
  ctaPrimary: { label: 'See my work →', href: '#projects' },
  ctaGhost: { label: 'Get in touch', href: '#contact' },
  stats: [
    { num: '2+', label: 'years of experience' },
    { num: '8', label: 'products shipped' },
    { num: '3', label: 'happy clients' },
  ],
  stickerInitial: 'R.',
  stickerAvailable: 'Available · 2026',
  stickerWork: '★ Open to work',
}

// ── About ─────────────────────────────────────────────────────────────────────

export const ABOUT = {
  eyebrow: '/ 02 — background',
  heading: 'About',
  headingAccent: 'me',
  para1: 'I build software for real clients. Started in web development at SMK Telkom Purwokerto, moved into fullstack and ML, and have been shipping production apps ever since — from POS systems to AI-powered tools.',
  para2start: 'My focus is on the full picture —',
  para2highlight: 'clean architecture, sharp interfaces, and AI that solves actual problems',
  para2end: '. I run IntechCode Enterprise, compete at national level, and write the backend when the brief calls for it.',
  quote: 'Ship fast, build right, and make it actually useful.',
  para3: 'Off the clock I\'m usually learning about Machine Learning and AI, preparing for gemastik 2027, or working on the next client project.',
  shippedAt: ['IntechCode', 'StematelDev'],
}

export const EXPERIENCE_SECTION = {
  eyebrow: '/ 03 — track record',
  heading: "Where I've",
  headingAccent: 'worked',
  description: 'A short CV — the companies, the schools, the competitions that shaped how I build today.',
  workLabel: '// Work Experience',
  workBadge: '02 ROLES',
  eduLabel: '// Education',
  eduBadge: '+ ACHIEVEMENTS',
}

export const WORK: WorkItem[] = [
  {
    logo: 'AT', logoClass: 'c-coral',
    role: 'Fullstack Developer',
    company: 'Atase Perdagangan Canberra', dates: 'Apr 2025 — Jun 2025', current: false,
    blurb: 'Developed and maintained features for Kontaineran.id export activity platform. Contributed to ExportCampus.id web-based education platform. Handled UI redesign, API integration, and website maintenance.',
    stack: ['Web Dev', 'UI Redesign', 'API Integration'],
  },
  {
    logo: 'DG', logoClass: 'c-ink',
    role: 'Mobile Developer',
    company: 'PT. Diginet Media', dates: 'Jul 2025 — Oct 2025', current: false,
    blurb: 'Built responsive and interactive mobile UI with Flutter using MVVM architecture and Stacked Framework. Wrote clean, modular, testable Dart code following best practices.',
    stack: ['Flutter', 'MVVM', 'Dart', 'Stacked'],
  },
  {
    logo: 'TEL', logoClass: 'c-ink',
    role: 'Frontend Developer',
    company: 'SMK Telkom Purwokerto', dates: 'Jun 2025 — Nov 2025', current: false,
    blurb: 'Maintained and updated the Buku Saku website to ensure smooth functionality and performance',
    stack: ['Laravel', 'Tailwind'],
  },
]

export const EDUCATION: EducationItem[] = [
  {
    logo: 'TEL', logoClass: 'c-ink',
    role: 'Informatics',
    company: 'Telkom University Bandung', dates: 'Jul 2026 — 2030',
    blurb: 'incoming student',
    stack: ['Web Dev', 'Mobile', 'AI'],
  },
  {
    logo: 'SMK', logoClass: 'c-ink',
    role: 'Software & Game Development (PPLG)',
    company: 'SMK Telkom Purwokerto', dates: 'Jul 2023 — 2026',
    blurb: 'Specializing in software development, mobile (Android), and artificial intelligence. Active in AI extracurricular. Part of the school web development team.',
    stack: ['Web Dev', 'Mobile', 'AI'],
  },
  {
    logo: 'SMP', logoClass: 'c-sunny',
    role: 'Junior High School',
    company: 'SMPN 8 Purwokerto', dates: 'Jul 2020 — Jun 2023',
    blurb: 'Completed junior high school in Purwokerto, Indonesia.',
    stack: [],
  },
]

// ── Projects ──────────────────────────────────────────────────────────────────

export const PROJECTS_SECTION = {
  eyebrow: '/ 04 — selected work · 2025-26',
  heading: 'Selected',
  headingAccent: 'work',
  description: 'Six projects across web apps, mobile, and the occasional weekend toy. Tap any card to read the case study.',
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    name: 'Sortify',
    tagline: 'Smart Waste, Real Rewards',
    description: 'AI-powered mobile app that classifies trash and rewards users for recycling.',
    longDescription: 'Sortify is a mobile app that uses AI to classify waste types from camera input. Users earn points for every item sorted correctly, which can be redeemed for vouchers — making recycling habit-forming and rewarding.',
    tech: ['Gemini AI', 'Laravel', 'Flutter', 'Docker'],
    url: '#', github: '#', year: '2025', featured: true,
    role: 'Backend Developer', duration: '1 month',
    challenge: 'Building a reliable real-time waste classification system that works across varied lighting conditions and trash types, while keeping the mobile experience fast and intuitive for everyday users.',
    solution: 'Integrated Gemini AI for image-based waste classification via the camera feed. Built a Laravel backend to handle point tracking, voucher logic, and user data. Flutter frontend with a clean UX focused on one-tap scanning.',
    impact: 'Delivered a working MVP with AI classification, gamification system, and voucher redemption — fully functional end to end.',
    screenshotCount: 1, category: 'product', image: '/sortify.png',
  },
  {
    id: '02',
    name: 'AIcademy',
    tagline: 'Find Your Role, Build Your Future',
    description: 'AI-powered platform that helps students discover career paths, validate internships, and generate ATS-optimized CVs.',
    longDescription: 'AIcademy is a student career platform built around AI. Students build a skill profile that gets validated against real company requirements, browse and register for internships directly through the platform, get a personalized career roadmap, generate ATS-optimized CVs using AI, and complete profiling quizzes so the system can recommend the most suitable roles for them.',
    tech: ['Nuxt.JS', 'Redis', 'Golang', 'Gemini AI'],
    url: '#', github: 'https://github.com/Rasyyao', year: '2025', featured: true,
    role: 'Fullstack Developer', duration: '2 months',
    challenge: 'Building a system that accurately matches student skill profiles to real industry requirements, while keeping the experience simple enough for students who have never written a CV before.',
    solution: 'Combined AI-driven profiling quizzes with a CV generator that follows ATS standards. Company validation layer ensures internship listings are verified before students apply. Career roadmap is generated dynamically based on each student\'s skill gap.',
    impact: 'End-to-end platform covering 5 core features: skill profiling, company validation, internship registration, AI CV generation, and career roadmapping — all in one student-facing app.',
    screenshotCount: 1, category: 'product', image: '/aicademy.png',
  },
  {
    id: '03',
    name: 'Lyori Farm Oils',
    tagline: 'From the Earth, Straight to You',
    description: 'Company profile website for an essential oil plantation business built with modern web stack.',
    longDescription: 'Lyori Farm Oils is a company profile website for an essential oil plantation client. Built to present the brand, products, and farm story in a clean and professional web presence. Focused on performance, visual clarity, and easy content navigation.',
    tech: ['Next.js', 'Express.js', 'Docker', 'PostgreSQL'],
    url: 'https://lyorifarmoils.com', github: '#', year: '2025', featured: false,
    role: 'Fullstack Developer', duration: '1 month',
    challenge: 'Translating a traditional plantation business into a clean, trustworthy digital presence that appeals to both local and potential export clients.',
    solution: 'Built a fast, SEO-friendly company profile with Next.js for the frontend and Express.js as the backend API. Containerized with Docker for easy deployment and maintenance on client\'s server.',
    impact: 'Delivered a fully functional company profile website — live and handed off to client.',
    screenshotCount: 1, category: 'client', image: '/lyori.jpeg',
  },
  {
    id: '04',
    name: 'ExportCampus',
    tagline: 'Indonesia\'s No.1 Export Education Platform',
    description: 'Web platform for export education, business legality services, barcode printing, merchandise marketplace, and subscription benefits.',
    longDescription: 'ExportCampus is Indonesia\'s largest export education platform. Built to serve Indonesian exporters with end-to-end tools: educational content about exporting, business legality assistance, barcode eceran printing service, an export merchandise marketplace, and a subscription plan with exclusive member benefits. The platform connects exporters with expert content and practical tools to increase their productivity.',
    tech: ['Next.js', 'Express.JS', 'PostgreSQL', 'Docker'],
    url: 'https://exportcampus.id', github: 'https://github.com/Rasyyao', year: '2025', featured: true,
    role: 'Fullstack Developer', duration: '2 months',
    challenge: 'Combining 5 distinct service features — education, legality, barcode, marketplace, and subscription — into one cohesive platform without overwhelming the user.',
    solution: 'Built a modular platform architecture where each feature lives independently but shares the same auth and subscription layer. Clean navigation that guides exporters step by step through each service.',
    impact: 'Delivered a fully functional multi-feature platform serving Indonesian exporters — live and in production.',
    screenshotCount: 2, category: 'product', image: '/export-campus.png',
  },
]

// ── Achievements ──────────────────────────────────────────────────────────────

export const ACHIEVEMENTS_SECTION = {
  eyebrow: '/ 05 — wins & recognition',
  heading: "Things I've",
  headingAccent: 'shipped',
  description: "A short record of awards, talks, and the projects I'm proudest of.",
}

export const STATS_STRIP = [
  { key: '// projects', big: '3+', lab: 'client projects shipped' },
  { key: '// experience', big: '2+', lab: 'years of freelance & work experience' },
  { key: '// competitions', big: '05', lab: 'national & regional competitions' },
  { key: '// awards', big: '03', lab: 'competition awards & recognitions' },
]

export const ACHIEVEMENTS: Achievement[] = [
  {
    year: '25',
    title: '3rd Place · Jagoan Hosting Infra Competition 2025',
    detail: 'Ranked 3rd in national-level hosting and infrastructure challenge.',
    tag: 'Award'
  },
  {
    year: '26',
    title: 'Medallion of Excellence · LKS Web Technologies — Central Java Province',
    detail: 'Awarded Medallion of Excellence at provincial level LKS Web Technologies competition.',
    tag: 'Award'
  },
  {
    year: '26',
    title: '1st Place · LKS Web Technologies — Banyumas Regency',
    detail: 'Ranked 1st at district level LKS Web Technologies competition.',
    tag: 'Award'
  },
  {
    year: '25',
    title: '2nd Runner-Up · Dinacom Software Development 2025',
    detail: 'Reached finals at Dinacom 2025 national software development competition.',
    tag: 'Finalist'
  },
  {
    year: '26',
    title: 'Finalist · Dinacom Software Development 2026',
    detail: 'Reached finals at Dinacom 2026 national software development competition.',
    tag: 'Finalist'
  },
]

// ── CTA Banner ────────────────────────────────────────────────────────────────



export const CTA = {
  badge: 'Open to new projects · 2026',
  heading1: "Let's build",
  heading2: 'something',
  headingAccent: 'real.',
  description: "Got a web app, mobile system, or AI tool that needs to actually ship? Let's talk.",
  btnPrimary: { label: 'Start a project →', href: '#contact' },
  btnGhost: { label: 'See my work', href: '#projects' },
  services: [
    { num: '01', ttl: 'Fullstack Web App', sub: 'Laravel, Next.js, SvelteKit — end to end', bg: 'var(--coral)' },
    { num: '02', ttl: 'Mobile & POS System', sub: 'Flutter apps for real business operations', bg: 'var(--sage)' },
    { num: '03', ttl: 'AI-Powered Tools', sub: 'ML integration, computer vision, smart backends', bg: 'var(--sunny)' },
  ] as ServiceCard[],
}

// ── Contact ───────────────────────────────────────────────────────────────────

export const CONTACT = {
  eyebrow: '/ 06 — contact',
  heading: 'Got a project?',
  headingAccent: "Let's talk.",
  description: "Whether it's a side project, a job, or just a hello — my inbox is genuinely open. I reply within 48 hours, weekdays.",
  formTitle: '…or send a note 💌',
  formTopics: ['A new project', 'Full-time role', 'Mentorship', 'Just saying hi', 'Something else'],
  channels: [
    { ic: '@',  label: 'Email',     value: 'naufalrasya21907@gmail.com', href: 'mailto:naufalrasya21907@gmail.com',            bg: 'var(--coral)', color: 'white'       },
    { ic: 'in', label: 'LinkedIn',  value: '/in/rasyahidayat',           href: 'https://linkedin.com/in/rasyahidayat',          bg: 'var(--sage)',  color: 'white'       },
    { ic: '⌂',  label: 'GitHub',    value: 'github.com/Rasyyao',         href: 'https://github.com/Rasyyao',                    bg: 'var(--sunny)', color: 'var(--ink)' },
    { ic: 'IG', label: 'Instagram', value: '@rasyyao',                   href: 'https://instagram.com/rasyyao',                 bg: 'var(--sky)',   color: 'white'       },
  ] as ContactChannel[],
}

// ── Footer ────────────────────────────────────────────────────────────────────

export const FOOTER = {
  sig: 'RASYA*',
  copyright: '© 2026 Rasya Hidayat',
  tagline: 'code, compete, ship · Purwokerto 2026',
  location: 'Purwokerto',
}

// ── Misc ──────────────────────────────────────────────────────────────────────

export const SKILLS = [
  {
    label: 'Frontend',
    items: ['React', 'Next.js', 'Vue.js', 'SvelteKit', 'TypeScript', 'Tailwind CSS']
  },
  {
    label: 'Backend',
    items: ['Laravel', 'Node.js', 'Go', 'REST API', 'MySQL', 'PostgreSQL']
  },
  {
    label: 'Mobile',
    items: ['Flutter', 'Dart', 'MVVM', 'Stacked Framework', 'Android']
  },
  {
    label: 'AI & ML',
    items: ['Python', 'TensorFlow', 'Scikit-learn', 'PyTorch', 'Computer Vision', 'CNN']
  },
  {
    label: 'Infra & Tools',
    items: ['Linux', 'VPS', 'Nginx', 'CI/CD', 'GitHub Actions', 'Docker']
  },
]

export const MARQUEE_ITEMS = [
  'Fullstack Web', 'Machine Learning', 'Mobile Apps', 'Laravel', 'Flutter', 'Next.JS', 'Vue.JS',
]

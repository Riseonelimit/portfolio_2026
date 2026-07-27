export const identity = {
  name: "Anand Sarolkar",
  firstName: "Anand",
  lastName: "Sarolkar",
  role: "Full Stack Product Engineer",
  location: "India",
  email: "anandrise2048@gmail.com",
  phone: "9356806025",
  github: "https://github.com/Riseonelimit",
  linkedin: "https://www.linkedin.com/in/anand-sarolkar-1298b0239/",
  intro:
    "I build useful digital products, then step away from the screen for travel, stories, games, and music. This is the full picture.",
} as const;

export const skills = [
  {
    label: "Interface",
    short: "UI",
    summary: "Web interfaces, interaction, and client-side state.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Redux Toolkit",
      "TanStack Query",
    ],
  },
  {
    label: "Systems",
    short: "API",
    summary: "APIs, authentication, and real-time features.",
    items: [
      "Node.js",
      "Express",
      "Spring Boot",
      "REST APIs",
      "Socket.IO",
      "Clerk",
    ],
  },
  {
    label: "Data",
    short: "DB",
    summary: "Relational, document, and cache layers.",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Supabase",
      "Prisma",
    ],
  },
  {
    label: "Delivery",
    short: "OPS",
    summary: "Cloud hosting, containers, and automated delivery.",
    items: [
      "AWS",
      "Docker",
      "GitHub Actions",
      "CI/CD",
      "CloudFront",
      "Route 53",
    ],
  },
  {
    label: "Intelligence",
    short: "AI",
    summary: "Applied LLM workflows, retrieval, and agentic systems.",
    items: [
      "AI Agents",
      "RAG",
      "LLM APIs",
      "Vector Search",
      "Prompt Engineering",
      "QLoRA",
    ],
  },
] as const;

export const experience = [
  {
    period: "Jul 2026 to Present",
    role: "Associate Solutions Engineer",
    company: "Omniscient Software Pvt. Ltd.",
    location: "India · Hybrid",
    summary:
      "Building and supporting production software as part of Omniscient Software's solutions engineering team.",
    highlights: ["Solutions engineering", "Banking software", "Production systems"],
  },
  {
    period: "Jul to Dec 2025",
    role: "Software Engineer",
    company: "LunaPrompts · Internship",
    location: "India · Remote",
    summary:
      "Contributed to scalable assessment and coding-platform features across frontend and backend systems.",
    highlights: ["React", "Full-stack development", "Coding platforms"],
  },
  {
    period: "Jan to Jun 2025",
    role: "Software Developer Intern",
    company: "Marva AI LLP",
    location: "India · Hybrid",
    summary:
      "Worked with a six-person team on AI-driven products, delivered four production-ready websites, and contributed to cross-platform mobile work.",
    highlights: ["Full-stack development", "Flutter", "AWS + CI/CD"],
  },
  {
    period: "Oct to Nov 2023",
    role: "Full-stack Developer",
    company: "Suvidha Foundation",
    location: "India · Remote",
    summary:
      "Rebuilt the foundation website and created an automated offer-letter workflow with secure, customisable templates, PDF generation, and email delivery.",
    highlights: ["React", "Puppeteer", "NodeMailer"],
  },
] as const;

export const projects = [
  {
    index: "01",
    name: "Chatopia",
    category: "Real-time social",
    description:
      "Rooms, private conversations, live notifications, and secure user access, designed as an always-on communication space.",
    stack: ["TypeScript", "React", "Socket.IO", "Supabase", "Prisma"],
    href: "https://github.com/Riseonelimit/Chatopia",
  },
  {
    index: "02",
    name: "SparkCharge",
    category: "EV infrastructure",
    description:
      "A booking platform that helps drivers discover charging stations, reserve time slots, and pay securely. Winner of first prize at a college project competition.",
    stack: ["MERN", "Google Maps API", "Razorpay", "Tailwind CSS"],
    href: "https://github.com/Riseonelimit/SparkCharge",
  },
  {
    index: "03",
    name: "Life Chronicle",
    category: "Reflective journaling",
    description:
      "A 100-day writing challenge for documenting daily life, sharing reflections, and turning consistency into a story.",
    stack: ["React", "Node.js", "Express", "MySQL", "Clerk"],
    href: "https://github.com/Riseonelimit/LifeChronicle",
  },
] as const;

export const education = [
  {
    year: "2026 · Completed",
    course: "MSc Computer Applications",
    place: "Modern College of Arts, Science and Commerce",
  },
  {
    year: "2024",
    course: "Bachelor of Computer Applications",
    place: "Modern College · CGPA 8.68 / 10 · Final-semester SGPA 9.84 / 10",
  },
  {
    year: "2021",
    course: "Higher Secondary Certificate · 79%",
    place: "Modern College of Arts, Science and Commerce",
  },
  {
    year: "2019",
    course: "Secondary School Certificate · 84%",
    place: "PES Modern High School",
  },
] as const;

export const travelMoments = [
  {
    number: "01",
    title: "I wait for the rain",
    text: "I like how rain slows everything down: wet leaves, quiet roads, cool air, and the smell of earth returning.",
  },
  {
    number: "02",
    title: "I take the long way",
    text: "I enjoy hiking without rushing the view. I would rather take the longer trail, notice the flowers, and let the place arrive slowly.",
  },
  {
    number: "03",
    title: "I stay long enough",
    text: "I like warm beaches, local food, small conversations, and having enough time to understand how a place actually feels.",
  },
] as const;

export const animeSeries = [
  {
    title: "One Piece",
    genre: "Adventure",
    reason: "World-building, freedom, friendship, and a journey that keeps expanding.",
  },
  {
    title: "Attack on Titan",
    genre: "Dark fantasy",
    reason: "High stakes, difficult choices, and consequences that reshape the story.",
  },
  {
    title: "Bleach",
    genre: "Supernatural",
    reason: "Distinct style, strong characters, and memorable battles.",
  },
  {
    title: "Naruto",
    genre: "Adventure",
    reason: "Growth, persistence, rivalry, and earning the bonds that matter.",
  },
] as const;

export const favoriteTracks = [
  {
    number: "01",
    title: "Arz Kiya Hai",
    artist: "Anuv Jain · Coke Studio Bharat",
    spotifyId: "1bMkimTb47umgNP6xCi4A1",
    feeling: "Soft light",
  },
  {
    number: "02",
    title: "HAPPY",
    artist: "NF",
    spotifyId: "3ZEno9fORwMA1HPecdLi0R",
    feeling: "Honest energy",
  },
  {
    number: "03",
    title: "O Rangrez",
    artist: "Shankar-Ehsaan-Loy · Shreya Ghoshal · Javed Bashir",
    spotifyId: "3rYZNvm6IXPIPIx9BPBQ18",
    feeling: "Colour and longing",
  },
  {
    number: "04",
    title: "Bairan",
    artist: "Banjaare",
    spotifyId: "0RsH8g8DxdYZgdGcod5I36",
    feeling: "On repeat",
  },
  {
    number: "05",
    title: "Sheesha",
    artist: "Mitta Ror · Swara Verma",
    spotifyId: "5f7bwVUH1fw7bhzQnby47c",
    feeling: "Late-night pulse",
  },
] as const;

export const smallThings = [
  { icon: "↗", title: "Always learning", text: "New stacks, new patterns, better questions." },
  { icon: "◫", title: "Games", text: "A good system is satisfying, especially when it is playable." },
  { icon: "◎", title: "Photography", text: "Small attempts to keep a place from disappearing." },
  { icon: "∞", title: "Building", text: "There is usually one more experiment in progress." },
] as const;

export const worlds = [
  { id: "tech", short: "01", label: "Work", title: "Work" },
  { id: "travel", short: "02", label: "Travel", title: "Travel" },
  { id: "anime", short: "03", label: "Anime", title: "Anime" },
  { id: "music", short: "04", label: "Music", title: "Music" },
  { id: "elsewhere", short: "05", label: "Beyond", title: "Beyond" },
] as const;

export type WorldId = (typeof worlds)[number]["id"];

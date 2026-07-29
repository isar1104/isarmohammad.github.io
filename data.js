// Single source of truth for site content.
// Edit this file to update your info — the rest of the site pulls from here automatically.

const SITE_DATA = {
  name: "Isar Mohammad",
  role: "Computer Science Student @ University of Twente",
  tagline: "Building networked systems, full-stack tools, and things that ship.",
  email: "isarm1104@gmail.com",
  location: "Enschede, Netherlands",
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/isar-mohammad-1a014a3a1/" },
    { label: "GitHub", url: "https://github.com/isar1104" },
  ],

  about: `I'm a first-year Computer Science student at the University of Twente with a strong interest
  in software development — currently exploring everything from networked systems to full-stack
  web development. Alongside my bachelor's, I'm part of the Honours Programme in Entrepreneurship,
  building the business side of my technical work. I'm fluent in English, Persian, Hindi, and Urdu,
  know French at an A2 level, and am currently learning Dutch. I enjoy working in international,
  cross-cultural teams.`,

  education: [
    {
      school: "University of Twente",
      degree: "BSc Computer Science (Technical Computer Science)",
      period: "2025 — Present",
      note: "Coursework spanning networked systems, algorithms, and full-stack development.",
    },
    {
      school: "University of Twente",
      degree: "Honours Programme — Entrepreneurship",
      period: "2025 — Present",
      note: "Entrepreneurial & Small Business Operations track, run alongside the CS bachelor's.",
    },
    {
      school: "Tehran International School",
      degree: "International Baccalaureate",
      period: "",
      note: "",
    },
  ],

  skills: {
    languages: ["Java", "Python", "JavaScript", "SQL"],
    web: ["Vue.js", "Tailwind CSS", "HTML/CSS", "React", "PostgreSQL"],
    systems: ["Networked systems", "Protocol design", "Concurrency"],
  },

  projects: [
    {
      title: "P2P Quarto",
      description:
        "A peer-to-peer implementation of the board game Quarto, playable across devices over a network. Built as co-lead developer alongside one teammate.",
      tech: ["Java", "Networking"],
      link: "",
    },
    {
      title: "Custom Networking Protocol",
      description:
        "Led a 5-person team building a networking protocol from scratch in Java — dynamic address allocation, flooding-based multi-hop routing, CSMA/CA medium access control, and reliable delivery via a sliding window with fragmentation and acknowledgements.",
      tech: ["Java", "Protocol Design", "Team Lead"],
      link: "",
    },
    {
      title: "Basetide Scheduling System",
      description:
        "Full-stack scheduling system built for Basetide, covering the database, backend logic, and frontend UI.",
      tech: ["PostgreSQL", "Vue", "Tailwind", "HTML"],
      link: "",
    },
    {
      title: "Zynyo Hackathon — 3rd Place",
      description:
        "Built a digital signature application in a time-boxed hackathon setting, placing 3rd overall.",
      tech: ["React", "Java"],
      link: "",
    },
  ],

  experience: [
    {
      role: "Mathematics Teacher",
      org: "Primary school, India",
      period: "",
      description: "Taught mathematics to primary school students.",
    },
  ],

  languages: [
    { name: "Persian", level: "Native / bilingual" },
    { name: "Urdu", level: "Native / bilingual" },
    { name: "English", level: "Full professional" },
    { name: "Hindi", level: "Full professional" },
    { name: "Dutch", level: "Elementary" },
    { name: "French", level: "Elementary (A2)" },
  ],
};

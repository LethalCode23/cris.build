import type { SiteContent } from "./types";

// Source: docs/PERFIL.md → "Publicable". Texts that PERFIL.md only has in Spanish
// (experience, education, skill areas) are translated here without adding data.
export const en = {
  profile: {
    role: "Backend & mobile engineer",
    location: "Colombia",
    experience: "5 years in enterprise software, since September 2021",
    specialty: "Java, .NET and Android",
    interests: "Football and video games",
  },
  headline: "I build enterprise systems and explain why I built them that way.",
  summary:
    "Systems engineer with 5 years of experience in enterprise software. I build APIs with Java and .NET, and native Android modules that keep working offline. Today I work on transactional and logistics systems.",
  nav: {
    label: "Main",
    home: "cris.build, home",
    projects: "Projects",
    resume: "Résumé",
    switchLanguage: "View in Spanish",
  },
  hero: {
    tabsLabel: "What to show",
    cta: "See projects",
    groups: [
      {
        id: "profile",
        name: "Profile",
        left: [
          { label: "Position", value: "Backend & mobile engineer" },
          { label: "Based in", value: "Colombia" },
        ],
        right: [
          { label: "Experience", value: "5 years in enterprise software" },
          { label: "Now at", value: "Incubadora Santander (Kikes)" },
        ],
      },
      {
        id: "game",
        name: "Game",
        left: [
          { label: "Strengths", value: "Java, .NET and Android" },
          { label: "Data", value: "SQL Server, MySQL and Sybase" },
        ],
        right: [
          { label: "Also", value: "APIs, data sync and cloud" },
          { label: "Best play", value: "SweetNest", href: "#proyectos" },
        ],
      },
      {
        id: "off-pitch",
        name: "Off the pitch",
        left: [{ label: "Sport", value: "Football" }],
        right: [{ label: "Hobby", value: "Video games" }],
      },
    ],
  },
  projectsSection: {
    title: "Projects",
    cta: "See the play",
    code: "Code",
    board: {
      description:
        "Tactics board: two bookings head for the same unit. The first one gets in and is saved; the second one bounces off and is rejected.",
      first: "Booking 1",
      second: "Booking 2",
      unit: "Same unit",
      accepted: "Saved",
      rejected: "Rejected",
    },
    work: {
      title: "More work",
      note: "Private code: I explain the solution, not the details.",
      problem: "Problem",
      solution: "Solution",
      more: "See the rest",
    },
    caseStudy: {
      role: "My part",
      stack: "Technologies",
      problem: "Problem",
      steps: "Moves",
      result: "Result",
      proof: "Proof",
      next: "What I would do differently today",
      otherPlays: "Other plays",
      back: "Back to projects",
    },
  },
  resumeSection: {
    title: "Résumé",
    downloadPdf: "Download PDF",
    present: "present",
    experience: "Experience",
    stack: "Technologies",
    skills: "Skills",
    education: "Education",
    languages: "Languages",
  },
  contact: {
    title: "Got a system or an app to build? Let's talk.",
    link: "Contact",
    emailCta: "Email me",
    linkedin: "LinkedIn",
    github: "GitHub",
    sourceCode: "Source code of this page",
    external: "external site",
  },
  work: [
    {
      id: "offline-sales",
      title: "Van sales and deliveries, offline",
      company: "Incubadora Santander (Kikes)",
      period: "2026",
      problem: "On the road there isn't always a signal, and a sale can't wait.",
      solution: "Everything is saved on the phone first and sent once the signal is back. Each record carries a unique ID, so the server doesn't duplicate it if it arrives twice.",
      role: "I built it on my own.",
      stack: ["Java", "Android", "Room", "Retrofit"],
    },
    {
      id: "poultry-costing",
      title: "From the henhouse to the cost of each egg",
      company: "Personal project, with a team",
      period: "2026",
      problem: "The real cost of an egg comes from combining a whole month of feed, mortality, production and expenses.",
      solution: "I moved a Python system to Java and Spring Boot: same business rules, with a layered architecture, secure access and more than 400 automated tests.",
      role: "Architect and developer, on a team with an accountant and another engineer.",
      stack: ["Java", "Spring Boot", "PostgreSQL", "React"],
    },
    {
      id: "warehouse",
      title: "One order, two sectors, two people",
      company: "Somic S.A.S.",
      period: "2024 – 2026",
      problem: "In a large warehouse, one person walking every sector for a single order loses time and makes more mistakes.",
      solution: "When an order is saved, the system splits it by sector, finds who works each one that day and assigns their part. Then it is packed, dispatched and invoiced.",
      role: "I designed it, built it and supported the go-live.",
      stack: ["Android", "GeneXus", "Node.js", "SQL Server"],
    },
    {
      id: "asset-inventory",
      title: "What there is, where it is and who is responsible",
      company: "Uniciencia",
      period: "2024",
      problem: "A university with several campuses needs to know what it has, where it is and who is responsible for it.",
      solution: "A native Android app and its API to register each asset with its campus, department and owner, transfer it between people, see its history and export Excel reports.",
      role: "I built it on my own. It was my first complete system.",
      stack: ["Java", "Android", "PHP", "Slim"],
    },
    {
      id: "degree-project",
      title: "Locking the door without rebuilding the house",
      company: "Degree project, Uniciencia",
      period: "2024",
      problem: "The system Law students use to manage their cases needed new features and better security.",
      solution: "I researched its weak points and fixed them: protected passwords, recovery by email and user lockout after several failed attempts. I also built what the administrative staff asked for.",
      role: "The research, the fixes and the new features.",
      stack: ["Java", "JSF"],
    },
    {
      id: "requests",
      title: "Requests, out of the inbox",
      company: "Uniciencia",
      period: "2024",
      problem: "Requests came in by email.",
      solution: "I adapted Faveo, an open source system, to the university's rules. People only see the topics that apply to them, and they can also write anonymously.",
      role: "The changes to the code, the data model and the interface.",
      stack: ["PHP", "Laravel", "MySQL"],
    },
  ],
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Backend & Mobile Enterprise Developer",
      start: "2026-07",
      summary:
        "I build and maintain transactional, logistics and high-volume operations systems, and integrate cloud services.",
      achievements: [
        "I single-handedly built the van sales and delivery modules of a native Android app. They let people sell and deliver offline, and send the data once the connection is back, without duplicates.",
      ],
      stack: ["Java", "Android", ".NET", "SQL Server", "Google Cloud"],
    },
    {
      company: "Somic S.A.S. (Caja de Software)",
      role: "Software Developer / Technical Consultant",
      start: "2024-10",
      end: "2026-07",
      summary:
        "Enterprise web and mobile apps on service-oriented architectures and low-code solutions, in agile teams.",
      achievements: [
        "I designed and built the warehouse operation of an ERP for medicine distributors: receiving, picking, packing and dispatch from a phone.",
        "The system splits each order by warehouse sector and assigns each part to the person working that sector that day.",
        "I was the technical lead for the go-live at one of the clients: I checked the data, ran tests and fixed issues on the spot.",
      ],
      stack: ["Android", "GeneXus", "Node.js", "SQL Server", "JavaScript"],
    },
    {
      company: "Uniciencia",
      role: "Full Stack / Mobile Developer",
      start: "2021-09",
      end: "2024-10",
      summary:
        "Information systems, web platforms and native mobile apps for academic and administrative management.",
      note: "SENA apprentice until January 2022, then hired directly.",
      achievements: [
        "I single-handedly built the university's asset inventory system, with a native Android app and its own API: what each campus has, who is responsible for each asset, its history and Excel reports.",
        "I adapted Faveo, an open source ticketing system, to handle requests that used to come in by email.",
      ],
      stack: ["Java", "Kotlin", "PHP", "Laravel", "MySQL"],
    },
  ],
  education: [
    {
      title: "Systems Engineer (bachelor's degree)",
      institution: "UNICIENCIA, Bucaramanga",
      period: "2022 – 2025",
      note: "Degree project: security and new features for the Law department's system.",
    },
    {
      title: "Professional Developer",
      institution: "Digital House",
      period: "2026",
    },
    {
      title: "Associate-level degree in Information Systems Analysis and Development",
      institution: "SENA",
      period: "2020 – 2022",
    },
    {
      title: "Mobile app development with Android and Java, 80 hours",
      institution: "SENA",
    },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B1, currently studying at UIS" },
  ],
  skills: [
    { area: "Backend", items: ["Java (Spring Boot)", ".NET (C#)", "Node.js", "PHP (Laravel, Slim)"] },
    { area: "Mobile", items: ["Native Android with Kotlin and Java", "GeneXus Mobile"] },
    { area: "Databases", items: ["SQL Server", "Sybase", "MySQL", "MariaDB", "PostgreSQL"] },
    { area: "Architecture", items: ["REST APIs", "Clean Architecture", "Hexagonal", "MVC", "Microservices", "Security (JWT, role-based permissions, password protection)"] },
    { area: "Cloud and version control", items: ["Google Cloud Platform", "Git", "GitLab", "GitHub", "GitFlow"] },
    { area: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "React"] },
  ],
} satisfies SiteContent;

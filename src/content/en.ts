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
      title: "Work for companies",
      note: "Private code: I explain the solution, not the company's details.",
      problem: "Problem",
      solution: "Solution",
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
  ],
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Backend & Mobile Enterprise Developer",
      start: "2026-07",
      summary:
        "I build and maintain transactional, logistics and high-volume operations systems, and integrate cloud services.",
      achievement:
        "I single-handedly built the van sales and delivery modules of a native Android app. They let people sell and deliver offline, and send the data once the connection is back, without duplicates.",
      stack: [".NET (C#)", "Java", "Kotlin", "Android Studio", "Google Cloud Platform", "SQL Server", "Sybase", "Git", "GitLab"],
    },
    {
      company: "Somic S.A.S. (Caja de Software)",
      role: "Software Developer / Technical Consultant",
      start: "2024-10",
      end: "2026-07",
      summary:
        "Enterprise web and mobile apps on service-oriented architectures and low-code solutions, in agile teams.",
      stack: ["Java", "Node.js", "JavaScript", "GeneXus (Web and Mobile)", "SQL Server", "Git", "GitHub", "GeneXus Server"],
    },
    {
      company: "Uniciencia",
      role: "Full Stack / Mobile Developer",
      start: "2021-09",
      end: "2024-10",
      summary:
        "Information systems, web platforms and native mobile apps for academic and administrative management.",
      note: "SENA apprentice until January 2022, then hired directly.",
      stack: ["Android Studio", "Java", "Kotlin", "PHP", "Laravel", "Angular", "JavaScript", "TypeScript", "MySQL", "MariaDB", "Git", "GitHub"],
    },
  ],
  education: [
    {
      title: "Systems Engineer (bachelor's degree)",
      institution: "UNICIENCIA, Bucaramanga",
      period: "2022 – 2025",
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
    { area: "Backend", items: ["Java (Spring Boot)", ".NET (C#)", "Node.js", "PHP (Laravel)"] },
    { area: "Architecture", items: ["REST APIs", "Clean Architecture", "Hexagonal", "MVC", "Microservices"] },
    { area: "Databases", items: ["SQL Server", "Sybase", "MySQL", "MariaDB"] },
    { area: "Mobile", items: ["Native Android with Kotlin and Java", "GeneXus Mobile"] },
    { area: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "React"] },
    { area: "Cloud and version control", items: ["Google Cloud Platform", "Git", "GitLab", "GitHub", "GitFlow"] },
  ],
} satisfies SiteContent;

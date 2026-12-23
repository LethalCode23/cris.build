import type { SiteContent } from "./types";

// Source: docs/PERFIL.md → "Publicable". Texts that PERFIL.md only has in Spanish
// (experience, education, skill areas) are translated here without adding data.
export const en = {
  profile: {
    role: "Backend engineer",
    location: "Colombia",
    experience: "5 years in enterprise software, since September 2021",
    specialty: "Java with Spring Boot and .NET",
    interests: "Football and video games",
  },
  headline: "I build enterprise systems and explain why I built them that way.",
  summary:
    "Systems engineer with 5 years of experience in enterprise software. I started with web and mobile apps, and today I work on transactional and logistics systems. My strength is building APIs with Java and .NET, and I also develop native Android apps.",
  heroPoints: [
    {
      title: "Profile",
      items: [
        { label: "Position", value: "Backend engineer" },
        { label: "Based in", value: "Colombia" },
        { label: "Experience", value: "5 years in enterprise software" },
        { label: "Now at", value: "Incubadora Santander (Kikes)" },
      ],
    },
    {
      title: "Game",
      items: [
        { label: "Strengths", value: "Java with Spring Boot and .NET" },
        { label: "Data", value: "SQL Server, MySQL and Sybase" },
        { label: "Also", value: "Android with Kotlin" },
        { label: "Best play", value: "SweetNest" },
      ],
    },
    {
      title: "Off the pitch",
      items: [{ value: "Football and video games" }],
    },
  ],
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Backend & Mobile Enterprise Developer",
      start: "2026-07",
      summary:
        "I build and maintain transactional, logistics and high-volume operations systems, and integrate cloud services.",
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
    { title: "Systems Engineer" },
    { title: "Technologist in Information Systems Analysis and Development" },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B1" },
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

export type TechLogoFile = {
  logo: string;
  /** Variante con mayor contraste sobre fondo oscuro, cuando el color original es muy oscuro. */
  logoDark?: string;
};

/**
 * Logos reales en `public/logos/`, los del carrusel del banner y los de las tarjetas de trabajos. Son marcas de sus dueños.
 * Origen: Devicon 2.18 (MIT). El de .NET usa el trazo de Simple Icons (CC0). Las versiones `-dark` solo cambian el tono.
 */
export const TECH_LOGO_FILES: Record<string, TechLogoFile> = {
  Java: { logo: "/logos/java.svg", logoDark: "/logos/java-dark.svg" },
  "Spring Boot": { logo: "/logos/spring.svg" },
  ".NET": { logo: "/logos/dotnet.svg" },
  Android: { logo: "/logos/android.svg" },
  Kotlin: { logo: "/logos/kotlin.svg" },
  Room: { logo: "/logos/room.svg", logoDark: "/logos/room-dark.svg" },
  Retrofit: { logo: "/logos/retrofit.svg", logoDark: "/logos/retrofit-dark.svg" },
  React: { logo: "/logos/react.svg" },
  "Node.js": { logo: "/logos/nodejs.svg" },
  GeneXus: { logo: "/logos/genexus.svg" },
  "SQL Server": { logo: "/logos/sqlserver.svg" },
  PostgreSQL: { logo: "/logos/postgresql.svg" },
  MySQL: { logo: "/logos/mysql.svg", logoDark: "/logos/mysql-dark.svg" },
  PHP: { logo: "/logos/php.svg" },
  Slim: { logo: "/logos/slim.svg" },
  Laravel: { logo: "/logos/laravel.svg" },
  JSF: { logo: "/logos/jsf.svg", logoDark: "/logos/jsf-dark.svg" },
  Docker: { logo: "/logos/docker.svg" },
  "Google Cloud": { logo: "/logos/googlecloud.svg" },
  GitLab: { logo: "/logos/gitlab.svg" },
  Ubuntu: { logo: "/logos/ubuntu.svg" },
  Figma: { logo: "/logos/figma.svg" },
  "Claude Code": { logo: "/logos/claudecode.svg" },
};

/** Tecnologías del carrusel del banner, en orden. */
const STRIP = [
  "Java",
  "Spring Boot",
  ".NET",
  "Android",
  "Kotlin",
  "React",
  "Node.js",
  "SQL Server",
  "PostgreSQL",
  "MySQL",
  "PHP",
  "Laravel",
  "Docker",
  "Google Cloud",
  "GitLab",
  "Ubuntu",
  "Figma",
  "Claude Code",
];

export type StripTech = TechLogoFile & { name: string };

export const TECH_LOGOS: StripTech[] = STRIP.map((name) => ({ name, ...TECH_LOGO_FILES[name] }));

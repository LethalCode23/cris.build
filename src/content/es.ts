import type { SiteContent } from "./types";

// Fuente: docs/PERFIL.md → "Publicable". No agregar nada que no esté allá.
export const es = {
  profile: {
    role: "Desarrollador backend",
    location: "Colombia",
    experience: "5 años en software empresarial, desde septiembre de 2021",
    specialty: "Java con Spring Boot y .NET",
    interests: "Fútbol y videojuegos",
  },
  headline: "Construyo sistemas empresariales y te cuento por qué los hice así.",
  summary:
    "Ingeniero de sistemas con 5 años de experiencia en software empresarial. Empecé con aplicaciones web y móviles, y hoy trabajo en sistemas transaccionales y de logística. Mi fuerte son las APIs con Java y .NET, y también desarrollo aplicaciones nativas para Android.",
  nav: {
    label: "Principal",
    home: "cris.build, inicio",
    projects: "Proyectos",
    resume: "Hoja de vida",
    switchLanguage: "Ver en inglés",
  },
  hero: {
    tabsLabel: "Qué datos ver",
    cta: "Ver proyectos",
    groups: [
      {
        id: "profile",
        name: "Perfil",
        left: [
          { label: "Posición", value: "Desarrollador backend" },
          { label: "Ubicación", value: "Colombia" },
        ],
        right: [
          { label: "Experiencia", value: "5 años en software empresarial" },
          { label: "Hoy en", value: "Incubadora Santander (Kikes)" },
        ],
      },
      {
        id: "game",
        name: "Juego",
        left: [
          { label: "Fuertes", value: "Java con Spring Boot y .NET" },
          { label: "Datos", value: "SQL Server, MySQL y Sybase" },
        ],
        right: [
          { label: "También", value: "Android con Kotlin" },
          // Apunta a la sección de proyectos hasta que exista la página del caso.
          { label: "Mejor jugada", value: "SweetNest", href: "#proyectos" },
        ],
      },
      {
        id: "off-pitch",
        name: "Fuera de la cancha",
        // PERFIL.md: "Fútbol y videojuegos", dividido en dos datos (etiquetas por aprobar).
        left: [{ label: "Deporte", value: "Fútbol" }],
        right: [{ label: "Pasatiempo", value: "Videojuegos" }],
      },
    ],
  },
  projectsSection: {
    title: "Proyectos",
    cta: "Ver la jugada",
    code: "Código",
    board: {
      description:
        "Pizarra de la jugada: dos reservas van hacia la misma unidad. La primera entra y se guarda; la segunda rebota y se rechaza.",
      first: "Reserva 1",
      second: "Reserva 2",
      unit: "Misma unidad",
      accepted: "Se guarda",
      rejected: "Se rechaza",
    },
    caseStudy: {
      role: "Mi parte",
      stack: "Tecnologías",
      problem: "Problema",
      steps: "Movimientos",
      result: "Resultado",
      proof: "Prueba",
      next: "Qué haría distinto hoy",
      otherPlays: "Otras jugadas",
      back: "Volver a proyectos",
    },
  },
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Desarrollador Backend & Mobile Enterprise",
      start: "2026-07",
      summary:
        "Desarrollo y mantengo sistemas transaccionales, de logística y de operación masiva, e integro servicios en la nube.",
      stack: [".NET (C#)", "Java", "Kotlin", "Android Studio", "Google Cloud Platform", "SQL Server", "Sybase", "Git", "GitLab"],
    },
    {
      company: "Somic S.A.S. (Caja de Software)",
      role: "Desarrollador de Software / Consultor Técnico",
      start: "2024-10",
      end: "2026-07",
      summary:
        "Aplicaciones web y móviles empresariales sobre arquitecturas orientadas a servicios y soluciones low-code, en equipos ágiles.",
      stack: ["Java", "Node.js", "JavaScript", "GeneXus (Web y Mobile)", "SQL Server", "Git", "GitHub", "GeneXus Server"],
    },
    {
      company: "Uniciencia",
      role: "Desarrollador Full Stack / Mobile",
      start: "2021-09",
      end: "2024-10",
      summary:
        "Sistemas de información, plataformas web y aplicaciones móviles nativas para la gestión académica y administrativa.",
      note: "Aprendiz SENA hasta enero de 2022 y contratación directa desde entonces.",
      stack: ["Android Studio", "Java", "Kotlin", "PHP", "Laravel", "Angular", "JavaScript", "TypeScript", "MySQL", "MariaDB", "Git", "GitHub"],
    },
  ],
  education: [
    { title: "Ingeniero de Sistemas" },
    { title: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información" },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1" },
  ],
  skills: [
    { area: "Backend", items: ["Java (Spring Boot)", ".NET (C#)", "Node.js", "PHP (Laravel)"] },
    { area: "Arquitectura", items: ["APIs REST", "Clean Architecture", "Hexagonal", "MVC", "Microservicios"] },
    { area: "Bases de datos", items: ["SQL Server", "Sybase", "MySQL", "MariaDB"] },
    { area: "Móvil", items: ["Android nativo con Kotlin y Java", "GeneXus Mobile"] },
    { area: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "React"] },
    { area: "Nube y versiones", items: ["Google Cloud Platform", "Git", "GitLab", "GitHub", "GitFlow"] },
  ],
} satisfies SiteContent;

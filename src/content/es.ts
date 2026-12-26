import type { SiteContent } from "./types";

// Fuente: docs/PERFIL.md → "Publicable". No agregar nada que no esté allá.
export const es = {
  profile: {
    role: "Desarrollador backend y móvil",
    location: "Colombia",
    experience: "5 años en software empresarial, desde septiembre de 2021",
    specialty: "Java, .NET y Android",
    interests: "Fútbol y videojuegos",
  },
  headline: "Construyo sistemas empresariales y te cuento por qué los hice así.",
  summary:
    "Ingeniero de sistemas con 5 años de experiencia en software empresarial. Construyo APIs con Java y .NET, y módulos nativos de Android que siguen funcionando sin internet. Hoy trabajo en sistemas transaccionales y de logística.",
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
          { label: "Posición", value: "Desarrollador backend y móvil" },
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
          { label: "Fuertes", value: "Java, .NET y Android" },
          { label: "Datos", value: "SQL Server, MySQL y Sybase" },
        ],
        right: [
          { label: "También", value: "APIs, sincronización y nube" },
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
    work: {
      title: "Trabajo en empresas",
      note: "Código privado: cuento la solución, no los detalles de la empresa.",
      problem: "Problema",
      solution: "Solución",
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
  resumeSection: {
    title: "Hoja de vida",
    downloadPdf: "Descargar PDF",
    present: "hoy",
    experience: "Experiencia",
    stack: "Tecnologías",
    skills: "Habilidades",
    education: "Estudios",
    languages: "Idiomas",
  },
  contact: {
    title: "¿Tienes un sistema o una app por construir? Hablemos.",
    link: "Contacto",
    emailCta: "Escríbeme",
    linkedin: "LinkedIn",
    github: "GitHub",
    sourceCode: "Código de esta página",
    external: "sitio externo",
  },
  work: [
    {
      id: "offline-sales",
      title: "Autoventa y entregas sin internet",
      company: "Incubadora Santander (Kikes)",
      period: "2026",
      problem: "En ruta no siempre hay señal, y la venta no puede esperar.",
      solution: "Todo se guarda primero en el celular y se envía cuando vuelve la señal. Cada registro lleva un identificador único, así que el servidor no lo duplica si llega dos veces.",
      role: "Lo hice solo.",
      stack: ["Java", "Android", "Room", "Retrofit"],
    },
  ],
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Desarrollador Backend & Mobile Enterprise",
      start: "2026-07",
      summary:
        "Desarrollo y mantengo sistemas transaccionales, de logística y de operación masiva, e integro servicios en la nube.",
      achievement:
        "Construí solo los módulos de autoventa y entregas de una app nativa de Android. Permiten vender y entregar sin internet, y envían los datos cuando vuelve la señal, sin duplicarlos.",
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
    {
      title: "Ingeniero de Sistemas",
      institution: "UNICIENCIA, Bucaramanga",
      period: "2022 – 2025",
    },
    {
      title: "Professional Developer",
      institution: "Digital House",
      period: "2026",
    },
    {
      title: "Tecnólogo en Análisis y Desarrollo de Sistemas de Información",
      institution: "SENA",
      period: "2020 – 2022",
    },
    {
      title: "Desarrollo de aplicaciones móviles con Android y Java, 80 horas",
      institution: "SENA",
    },
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "B1, en curso en la UIS" },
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

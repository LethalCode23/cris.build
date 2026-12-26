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
      title: "Más trabajos",
      note: "Código privado: cuento la solución, no los detalles.",
      problem: "Problema",
      solution: "Solución",
      more: "Ver los demás",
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
    {
      id: "poultry-costing",
      title: "Del galpón al costo de cada huevo",
      company: "Proyecto personal, en equipo",
      period: "2026",
      problem: "El costo real de un huevo sale de juntar alimento, mortalidad, producción y costos de todo el mes.",
      solution: "Pasé a Java y Spring Boot un sistema en Python: mismas reglas de negocio, con arquitectura por capas, acceso seguro y más de 400 pruebas automáticas.",
      role: "Arquitecto y desarrollador, en un equipo con un contador y otro ingeniero.",
      stack: ["Java", "Spring Boot", "PostgreSQL", "React"],
    },
    {
      id: "warehouse",
      title: "Un pedido, dos sectores, dos personas",
      company: "Somic S.A.S.",
      period: "2024 – 2026",
      problem: "En una bodega grande, una sola persona recorriendo todos los sectores por un pedido pierde tiempo y se equivoca más.",
      solution: "Al guardar el pedido, el sistema lo divide por sectores, busca quién trabaja en cada uno ese día y le asigna su parte. Después se empaca, se despacha y se factura.",
      role: "Lo diseñé, lo construí y acompañé la puesta en marcha.",
      stack: ["Android", "GeneXus", "Node.js", "SQL Server"],
    },
    {
      id: "asset-inventory",
      title: "Qué hay, dónde está y quién responde",
      company: "Uniciencia",
      period: "2024",
      problem: "Una universidad con varias sedes necesita saber qué tiene, dónde está y quién responde por cada cosa.",
      solution: "Una app nativa de Android y su API para registrar cada activo con su sede, dependencia y responsable, pasarlo de una persona a otra, ver su historial y sacar los reportes en Excel.",
      role: "Lo hice solo. Fue mi primer sistema completo.",
      stack: ["Java", "Android", "PHP", "Slim"],
    },
    {
      id: "degree-project",
      title: "Cerrar la puerta sin cambiar la casa",
      company: "Proyecto de grado, Uniciencia",
      period: "2024",
      problem: "El sistema con el que los estudiantes de Derecho manejan sus procesos necesitaba funciones nuevas y más seguridad.",
      solution: "Investigué sus puntos débiles y los corregí: contraseñas protegidas, recuperación por correo y bloqueo del usuario tras varios intentos fallidos. También construí lo que pidió el área administrativa.",
      role: "La investigación, las correcciones y las funciones nuevas.",
      stack: ["Java", "JSF"],
    },
    {
      id: "requests",
      title: "Las solicitudes, fuera del correo",
      company: "Uniciencia",
      period: "2024",
      problem: "Las solicitudes llegaban por correo.",
      solution: "Adapté Faveo, un sistema open source, a las reglas de la universidad. Cada persona ve solo los temas que le corresponden según su vínculo, y puede escribir de forma anónima.",
      role: "Los cambios al código, al modelo de datos y a la interfaz.",
      stack: ["PHP", "Laravel", "MySQL"],
    },
  ],
  experience: [
    {
      company: "Incubadora Santander (Kikes)",
      role: "Desarrollador Backend & Mobile Enterprise",
      start: "2026-07",
      summary:
        "Desarrollo y mantengo sistemas transaccionales, de logística y de operación masiva, e integro servicios en la nube.",
      achievements: [
        "Construí solo los módulos de autoventa y entregas de una app nativa de Android. Permiten vender y entregar sin internet, y envían los datos cuando vuelve la señal, sin duplicarlos.",
      ],
      stack: ["Java", "Android", ".NET", "SQL Server", "Google Cloud"],
    },
    {
      company: "Somic S.A.S. (Caja de Software)",
      role: "Desarrollador de Software / Consultor Técnico",
      start: "2024-10",
      end: "2026-07",
      summary:
        "Aplicaciones web y móviles empresariales sobre arquitecturas orientadas a servicios y soluciones low-code, en equipos ágiles.",
      achievements: [
        "Diseñé y construí la operación de bodega de un ERP para distribuidoras de medicamentos: recepción, alistamiento, empaque y despacho desde el celular.",
        "El sistema divide cada pedido por sectores y asigna cada parte al auxiliar que trabaja en ese sector ese día.",
        "Fui el responsable técnico de la salida en vivo en uno de los clientes: revisé los datos, hice pruebas y resolví las novedades en el momento.",
      ],
      stack: ["Android", "GeneXus", "Node.js", "SQL Server", "JavaScript"],
    },
    {
      company: "Uniciencia",
      role: "Desarrollador Full Stack / Mobile",
      start: "2021-09",
      end: "2024-10",
      summary:
        "Sistemas de información, plataformas web y aplicaciones móviles nativas para la gestión académica y administrativa.",
      note: "Aprendiz SENA hasta enero de 2022 y contratación directa desde entonces.",
      achievements: [
        "Construí solo el sistema de inventario de activos de la universidad, con app nativa de Android y API propia: qué hay en cada sede, quién responde por cada activo, su historial y los reportes en Excel.",
        "Adapté Faveo, un sistema open source de tickets, para recibir las solicitudes que antes llegaban por correo.",
      ],
      stack: ["Java", "Kotlin", "PHP", "Laravel", "MySQL"],
    },
  ],
  education: [
    {
      title: "Ingeniero de Sistemas",
      institution: "UNICIENCIA, Bucaramanga",
      period: "2022 – 2025",
      note: "Proyecto de grado: seguridad y nuevas funciones para el sistema del área de Derecho.",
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
    { area: "Backend", items: ["Java (Spring Boot)", ".NET (C#)", "Node.js", "PHP (Laravel, Slim)"] },
    { area: "Móvil", items: ["Android nativo con Kotlin y Java", "GeneXus Mobile"] },
    { area: "Bases de datos", items: ["SQL Server", "Sybase", "MySQL", "MariaDB", "PostgreSQL"] },
    { area: "Arquitectura", items: ["APIs REST", "Clean Architecture", "Hexagonal", "MVC", "Microservicios", "Seguridad (JWT, permisos por perfil, protección de contraseñas)"] },
    { area: "Nube y versiones", items: ["Google Cloud Platform", "Git", "GitLab", "GitHub", "GitFlow"] },
    { area: "Frontend", items: ["Angular", "TypeScript", "JavaScript", "React"] },
  ],
} satisfies SiteContent;

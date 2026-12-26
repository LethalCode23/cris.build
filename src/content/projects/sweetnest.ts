import { LINKS } from "@/constants/profile";
import type { Project } from "../types";

// Fuente: docs/PERFIL.md → "Proyecto destacado: SweetNest". Falta el enlace de la versión publicada (DT-008).
export const sweetnest = {
  slug: "sweetnest",
  repos: [
    { label: "SweetNestUI", href: LINKS.sweetNestUi },
    { label: "SweetNestApp", href: LINKS.sweetNestApp },
  ],
  stack: {
    frontend: ["React", "Vite", "Material UI", "React Hook Form", "Yup"],
    backend: ["Java", "Spring Boot"],
  },
  mainStack: ["Java", "Spring Boot", "React"],
  text: {
    es: {
      title: "SweetNest",
      summary:
        "Aplicación web para buscar alojamientos por destino y fechas, y reservarlos. Los anfitriones gestionan sus reservas.",
      role: "Lo hice solo, de la base de datos a la interfaz, como proyecto del programa Professional Developer de Digital House.",
      mainPlay: {
        title: "Dos personas, la misma habitación, el mismo segundo",
        problem: "Si dos personas reservaban la misma unidad a la vez, las dos podían verla libre.",
        steps: [
          "La primera reserva bloquea la unidad en la base de datos (SELECT … FOR UPDATE).",
          "La segunda espera su turno.",
          "Al entrar, revisa las fechas otra vez y ya ve el cruce.",
        ],
        result: "Solo una reserva se guarda. La otra persona recibe un aviso claro.",
        proof: {
          label: "Un test lanza dos reservas simultáneas y exige que solo una pase: ReservasConcurrencyTests.java",
          href: LINKS.sweetNestConcurrencyTest,
        },
      },
      next: [
        "Agregaría una búsqueda con IA, para pedir \"algo tranquilo cerca al mar para cuatro personas\" en vez de llenar filtros. La IA entendería la búsqueda. Las fechas y la disponibilidad las seguiría validando el backend.",
      ],
      plays: [
        {
          problem: "Una sesión vencida hacía fallar hasta las páginas públicas.",
          result: "El filtro de seguridad deja pasar lo público, y el cliente limpia la sesión y reintenta.",
        },
        {
          problem: "Cualquier usuario con sesión podía editar perfiles y permisos por la API.",
          result: "Esos endpoints ahora exigen el perfil de administrador.",
        },
      ],
    },
    en: {
      title: "SweetNest",
      summary:
        "Web app to search for accommodations by destination and dates, and book them. Hosts manage their bookings.",
      role: "I built it on my own, from the database to the interface, as a project for Digital House's Professional Developer program.",
      mainPlay: {
        title: "Two people, the same room, the same second",
        problem: "If two people booked the same unit at once, both could see it as free.",
        steps: [
          "The first booking locks the unit in the database (SELECT … FOR UPDATE).",
          "The second one waits its turn.",
          "Once in, it checks the dates again and sees the clash.",
        ],
        result: "Only one booking is saved. The other person gets a clear message.",
        proof: {
          label: "A test fires two bookings at once and requires that only one goes through: ReservasConcurrencyTests.java",
          href: LINKS.sweetNestConcurrencyTest,
        },
      },
      next: [
        "I would add AI search, so you could ask for \"somewhere quiet near the sea for four people\" instead of filling in filters. AI would understand the request. The backend would still check dates and availability.",
      ],
      plays: [
        {
          problem: "An expired session made even the public pages fail.",
          result: "The security filter lets public requests through, and the client clears the session and retries.",
        },
        {
          problem: "Any signed-in user could edit profiles and permissions through the API.",
          result: "Those endpoints now require the administrator profile.",
        },
      ],
    },
  },
} satisfies Project;

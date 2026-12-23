import { LINKS } from "@/constants/profile";
import type { Project } from "../types";

// Fuente: docs/PERFIL.md → "Proyecto destacado: SweetNest". "Mi parte" sigue pendiente: no se agrega.
export const sweetnest = {
  slug: "sweetnest",
  repos: [
    { label: "SweetNestUI", href: LINKS.sweetNestUi },
    { label: "SweetNestApp", href: LINKS.sweetNestApp },
  ],
  stack: {
    frontend: ["React", "Vite", "Material UI", "React Hook Form", "Yup"],
    backend: ["Java"],
  },
  text: {
    es: {
      title: "SweetNest",
      summary:
        "Aplicación web para buscar alojamientos por destino y fechas, y reservarlos. Los anfitriones gestionan sus reservas.",
      plays: [
        {
          problem:
            "Se podía escoger un rango de fechas aunque ninguna unidad estuviera libre todas las noches.",
          result:
            "El backend valida el cruce al crear la reserva y la interfaz solo ofrece las unidades disponibles.",
        },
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
      plays: [
        {
          problem: "You could pick a date range even when no unit was free for every night.",
          result:
            "The backend checks for overlaps when the booking is created, and the UI only offers available units.",
        },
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

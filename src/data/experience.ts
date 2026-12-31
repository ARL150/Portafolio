import { tx, type Text } from "@/lib/lang";

export interface ExperienceItem {
  title: Text;
  organization: Text;
  location: Text;
  period: Text;
  url?: string;
  bullets: Text[];
}

const ags = tx("Aguascalientes, México", "Aguascalientes, Mexico");

export const workExperience: ExperienceItem[] = [
  {
    title: tx("Desarrollador de software freelance", "Freelance software developer"),
    organization: tx("Softnext y clientes independientes", "Softnext and independent clients"),
    location: ags,
    period: tx("2024 – Actualidad", "2024 – Present"),
    url: "https://www.softnext.tech",
    bullets: [
      tx("Sistemas empresariales, tiendas en línea y sitios web, desde los requerimientos hasta producción.", "Business systems, online stores and websites, from requirements to production."),
      tx("Interfaces en React, Astro y Angular sobre servicios Node.js con Supabase y Firebase.", "React, Astro and Angular interfaces on Node.js services with Supabase and Firebase."),
      tx("Tiendas en Shopify con catálogo, pagos y envíos para tres marcas.", "Shopify stores with catalog, payments and shipping for three brands."),
      tx("Configuración de servidores, dominios y hosting, y mantenimiento después de la entrega.", "Server, domain and hosting setup, plus maintenance after delivery."),
      tx("Trato directo con clientes sin perfil técnico y entregas por etapas.", "Direct work with non-technical clients and phased deliveries."),
    ],
  },
  {
    title: tx("Apoyo en área tecnológica", "Technology support"),
    organization: "Notaría 32",
    location: ags,
    period: tx("2021 – Actualidad", "2021 – Present"),
    bullets: [
      tx("Automatización de tareas repetitivas del proceso documental, con menos tiempo para armar y consultar expedientes.", "Automated repetitive document tasks, cutting the time needed to assemble and look up case files."),
      tx("Flujos digitales en lugar de controles manuales en papel.", "Digital workflows in place of manual paper controls."),
      tx("Soporte y mantenimiento de sistemas internos y equipo de cómputo.", "Support and maintenance of internal systems and computer equipment."),
    ],
  },
  {
    title: tx("Asistente de oficina", "Office assistant"),
    organization: "Despacho Lic. José de Jesús Robledo Muñoz",
    location: ags,
    period: "2019 – 2021",
    bullets: [
      tx("Atención al público y gestión de trámites ante instancias gubernamentales.", "Customer service and filings with government agencies."),
      tx("Soporte en paquetería Office para la operación diaria del despacho.", "Microsoft Office support for the firm's daily work."),
    ],
  },
];

/** Etapas del ciclo de desarrollo en las que participa. */
export const lifecycle: { step: Text; text: Text }[] = [
  { step: tx("Requerimientos", "Requirements"), text: tx("Hablo con el cliente y lo convierto en especificaciones.", "I talk with the client and turn it into specifications.") },
  { step: tx("Arquitectura", "Architecture"), text: tx("Defino datos, roles y tecnologías antes de programar.", "I define data, roles and technologies before coding.") },
  { step: tx("Desarrollo", "Development"), text: tx("Construyo interfaz, servidor y base de datos.", "I build the interface, server and database.") },
  { step: tx("Pruebas", "Testing"), text: tx("Reviso tipos, compilación y uso en celular y computadora.", "I check types, builds and use on phone and desktop.") },
  { step: tx("Despliegue", "Deployment"), text: tx("Publico con dominio, DNS y variables de entorno.", "I publish with domain, DNS and environment variables.") },
  { step: tx("Mantenimiento", "Maintenance"), text: tx("Doy soporte y sigo mejorando después de la entrega.", "I support it and keep improving it after delivery.") },
];

export interface EducationItem extends ExperienceItem {
  completed?: Text;
  badges?: { text: Text; kind: "grade" | "award" | "rank" }[];
}

export const education: EducationItem[] = [
  {
    title: tx("Ingeniería en Sistemas Computacionales", "B.Eng. in Computer Systems Engineering"),
    organization: "Universidad Autónoma de Aguascalientes",
    location: ags,
    period: "2022 – 2026",
    url: "https://www.uaa.mx/portal/",
    completed: tx("Carrera concluida", "Degree program completed"),
    badges: [
      { text: tx("Promedio: 9.65 / 10", "GPA: 9.65 / 10"), kind: "grade" },
      { text: tx("EGEL-CENEVAL: Desempeño Sobresaliente", "EGEL-CENEVAL: Outstanding Performance"), kind: "award" },
    ],
    bullets: [
      tx("Carrera concluida en diciembre de 2026.", "Completed in December 2026."),
      tx(
        "Desempeño Sobresaliente en el EGEL-CENEVAL (septiembre de 2026), el nivel más alto del examen nacional de egreso.",
        "Outstanding Performance in the EGEL-CENEVAL (September 2026), the highest level of Mexico's national graduation exam."
      ),
      tx("Proyecto de bases de datos distribuidas: NovaPOS, con 4 nodos de MongoDB.", "Distributed databases project: NovaPOS, with 4 MongoDB nodes."),
    ],
  },
  {
    title: tx("Intercambio académico", "Academic exchange"),
    organization: tx("Universidad de Granada — E.T.S. de Ingenierías Informática y de Telecomunicación", "University of Granada — School of Computer Science and Telecommunications Engineering"),
    location: tx("Granada, España", "Granada, Spain"),
    period: "2025",
    url: "https://etsiit.ugr.es/",
    badges: [{ text: tx("Top 300 mundial — QS Rankings", "Top 300 worldwide — QS Rankings"), kind: "rank" }],
    bullets: [
      tx("Seguridad en sistemas operativos, con prácticas en Linux.", "Operating systems security, with hands-on Linux labs."),
      tx("Gestión de recursos digitales.", "Digital resource management."),
      tx("Compresión y recuperación de información multimedia.", "Multimedia information compression and retrieval."),
    ],
  },
  {
    title: tx("Educación media superior", "High school"),
    organization: "Colegio Cristóbal Colón",
    location: ags,
    period: "2019 – 2022",
    bullets: [],
  },
];

/** Áreas de la carrera. Son temas de formación, no una lista de materias. */
export const studyAreas: Text[] = [
  tx("Ingeniería de software", "Software engineering"),
  tx("Programación", "Programming"),
  tx("Algoritmos", "Algorithms"),
  tx("Estructuras de datos", "Data structures"),
  tx("Bases de datos", "Databases"),
  tx("Redes", "Networks"),
  tx("Sistemas operativos", "Operating systems"),
  tx("Arquitectura de computadoras", "Computer architecture"),
  tx("Ingeniería de requerimientos", "Requirements engineering"),
  tx("Calidad de software", "Software quality"),
  tx("Seguridad informática", "Information security"),
  tx("Computación en la nube", "Cloud computing"),
];

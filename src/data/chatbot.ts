import { certifications } from "./certifications";
import { clientCount, liveCount, projects } from "./projects";
import { technicalSkills } from "./skills";
import { phoneDisplay, whatsappUrl } from "@/lib/site";

export interface BotLink {
  label: string;
  href: string;
}

export interface BotReply {
  text: string;
  links?: BotLink[];
  /** Preguntas sugeridas después de la respuesta. */
  next?: string[];
}

interface Intent {
  /** Palabras o frases ya normalizadas (minúsculas y sin acentos). */
  keys: string[];
  reply: () => BotReply;
}

const EMAIL = "abrahamrobledo0402@gmail.com";
const contactLinks: BotLink[] = [
  { label: "WhatsApp", href: whatsappUrl },
  { label: "Ir al formulario", href: "#contacto" },
  { label: "Enviar correo", href: `mailto:${EMAIL}` },
];

const listOf = (category: string) =>
  projects.filter((p) => p.category === category && p.demo).map((p) => ({ label: p.title, href: p.demo! }));

const intents: Intent[] = [
  {
    keys: ["sueldo", "salario", "pretension", "pretensiones", "precio", "costo", "cuesta", "cobra", "cobras", "cuanto", "cotizacion", "presupuesto"],
    reply: () => ({
      text: "Ese tema se ve mejor directo con Abraham. Escríbele y te responde.",
      links: contactLinks,
      next: ["¿Qué experiencia tienes?", "Descargar CV"],
    }),
  },
  {
    keys: ["tienda", "tiendas", "shopify", "ecommerce", "e-commerce", "vender", "ventas", "pagos", "stripe"],
    reply: () => ({
      text: "Ha desarrollado tiendas en Shopify con catálogo por categorías y atención por WhatsApp. Estas están en producción:",
      links: listOf("tienda"),
      next: ["¿Qué tecnologías usas?", "¿Cómo te contacto?"],
    }),
  },
  {
    keys: ["servicio", "servicios", "ofreces", "ofrece", "haces", "hace", "pagina", "web", "sitio", "sistema", "sistemas", "automatizar", "automatizacion", "app"],
    reply: () => ({
      text: "Puede aportar en desarrollo de sitios y sistemas web a la medida, tiendas en línea, automatización de procesos e integración de pagos, desde los requerimientos hasta publicarlo.",
      links: [{ label: "Qué puede aportar", href: "#servicios" }],
      next: ["Ver proyectos", "¿Qué experiencia tienes?"],
    }),
  },
  {
    keys: ["proyecto", "proyectos", "portafolio", "trabajos", "cliente", "clientes", "marie", "aco", "notaria", "valenne", "ejemplos"],
    reply: () => ({
      text: `Tiene ${liveCount} sitios y sistemas en producción para ${clientCount} clientes y su propio estudio. Los más recientes:`,
      links: [
        ...projects.filter((p) => p.isNew && p.demo).map((p) => ({ label: p.title, href: p.demo! })),
        { label: "Ver todos", href: "#proyectos" },
      ],
      next: ["¿Qué tecnologías usas?", "¿Cómo te contacto?"],
    }),
  },
  {
    keys: ["tecnologia", "tecnologias", "stack", "lenguaje", "lenguajes", "programas", "habilidades", "react", "angular", "node", "python", "aws"],
    reply: () => ({
      text: technicalSkills
        .slice(0, 3)
        .map((c) => `${c.category}: ${c.skills.join(", ")}.`)
        .join("\n"),
      links: [{ label: "Ver habilidades", href: "#habilidades" }],
      next: ["¿Tienes certificaciones?", "Ver proyectos"],
    }),
  },
  {
    keys: ["certificacion", "certificaciones", "certificado", "certificados", "scrum", "oracle"],
    reply: () => ({
      text: certifications.map((c) => `• ${c.title}`).join("\n"),
      links: [{ label: "Ver credenciales", href: "#certificaciones" }],
      next: ["¿Qué estudiaste?", "Descargar CV"],
    }),
  },
  {
    keys: ["estudiaste", "estudia", "estudio", "estudios", "universidad", "uni", "uaa", "carrera", "egresado", "graduado", "titulo", "promedio", "granada", "egel", "educacion"],
    reply: () => ({
      text: "Terminó Ingeniería en Sistemas Computacionales en la UAA en diciembre de 2026, con promedio de 9.65 y Desempeño Sobresaliente en el EGEL-CENEVAL. En 2025 estuvo de intercambio en la Universidad de Granada.",
      links: [{ label: "Ver educación", href: "#educacion" }],
      next: ["¿Estás disponible para trabajar?", "Descargar CV"],
    }),
  },
  {
    keys: ["experiencia", "trabajado", "anos"],
    reply: () => ({
      text: "Desarrolla software a la medida como freelance desde 2024 y apoya el área tecnológica de la Notaría 32 desde 2021.",
      links: [{ label: "Ver experiencia", href: "#experiencia" }],
      next: ["Ver proyectos", "Descargar CV"],
    }),
  },
  {
    keys: ["cv", "curriculum", "resume"],
    reply: () => ({
      text: "Aquí está su CV en PDF. También hay una versión interactiva tipo terminal.",
      links: [
        { label: "Descargar CV", href: "/cv.pdf" },
        { label: "CV interactivo", href: "#cv-interactivo" },
      ],
      next: ["¿Estás disponible para trabajar?"],
    }),
  },
  {
    keys: ["disponible", "disponibilidad", "vacante", "empleo", "trabajar", "trabajo", "contratar", "contratarte", "reclutador", "freelance", "home office", "home", "remoto", "remota", "distancia", "hibrido", "presencial", "completo", "tiempo completo"],
    reply: () => ({
      text: "Sí. Busca un puesto de desarrollador en home office. Si tienes una vacante, escríbele.",
      links: [...contactLinks, { label: "Descargar CV", href: "/cv.pdf" }],
      next: ["¿Qué estudiaste?", "Ver proyectos"],
    }),
  },
  {
    keys: ["contacto", "contactar", "contactarte", "correo", "email", "mail", "escribir", "hablar", "linkedin", "github", "whatsapp", "telefono", "numero", "celular", "llamar"],
    reply: () => ({
      text: `Puedes escribirle o llamarle al ${phoneDisplay}, mandar correo a ${EMAIL} o usar el formulario.`,
      links: [
        ...contactLinks,
        { label: "LinkedIn", href: "https://linkedin.com/in/abraham-robledo-82a750271" },
        { label: "GitHub", href: "https://github.com/ARL150" },
      ],
    }),
  },
  {
    keys: ["donde", "ubicacion", "ciudad", "vives", "aguascalientes"],
    reply: () => ({
      text: "Está en Aguascalientes, México, y busca trabajar en home office. Ya ha entregado proyectos a clientes de otro estado.",
      next: ["¿Estás disponible para trabajar?", "¿Cómo te contacto?"],
    }),
  },
  {
    keys: ["ingles", "idioma", "idiomas", "english"],
    reply: () => ({ text: "Español nativo e inglés intermedio (B1 / B2).", next: ["¿Qué estudiaste?"] }),
  },
  {
    keys: ["bot", "robot", "humano", "ia", "chatgpt"],
    reply: () => ({
      text: "Soy un asistente con respuestas automáticas, no una persona. Para algo más específico, escríbele directo a Abraham.",
      links: contactLinks,
    }),
  },
  {
    keys: ["gracias", "perfecto", "genial", "excelente"],
    reply: () => ({ text: "¡Con gusto! Si quieres dar el siguiente paso, aquí está el contacto.", links: contactLinks }),
  },
  {
    keys: ["hola", "buenas", "buenos", "hey", "hi", "hello", "que tal"],
    reply: () => ({ text: "¡Hola! ¿Qué te gustaría saber?", next: starters }),
  },
];

export const starters = ["¿Buscas home office?", "¿Qué experiencia tienes?", "¿Qué tecnologías usas?", "Ver proyectos", "Descargar CV"];

export const greeting: BotReply = {
  text: "¡Hola! Soy el asistente automático de Abraham. Pregúntame por su experiencia, proyectos o disponibilidad.",
  next: starters,
};

export function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, " ")
    .trim();
}

/** Elige la intención con más coincidencias; en empate gana la primera de la lista. */
export function answer(question: string): BotReply {
  const padded = ` ${normalize(question)} `;
  let best: Intent | undefined;
  let bestScore = 0;
  for (const intent of intents) {
    const score = intent.keys.filter((k) => padded.includes(` ${k} `)).length;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return (
    best?.reply() ?? {
      text: "Esa no me la sé. Puedes preguntarle directo a Abraham o elegir uno de estos temas.",
      links: contactLinks,
      next: starters,
    }
  );
}

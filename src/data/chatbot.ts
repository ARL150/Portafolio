import { certifications } from "./certifications";
import { clientCount, liveCount, projects } from "./projects";
import { technicalSkills } from "./skills";
import { cvFiles, githubUrl, linkedinUrl, phoneDisplay, whatsappUrl } from "@/lib/site";
import { translate, type Lang, type Translate } from "@/lib/lang";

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
  /** Palabras o frases ya normalizadas (minúsculas y sin acentos), en español e inglés. */
  keys: string[];
  reply: (t: Translate) => BotReply;
}

const EMAIL = "abrahamrobledo0402@gmail.com";

const contactLinks = (t: Translate): BotLink[] => [
  { label: "WhatsApp", href: whatsappUrl },
  { label: t("Ir al formulario", "Go to the form"), href: "#contacto" },
  { label: t("Enviar correo", "Send email"), href: `mailto:${EMAIL}` },
];

// Preguntas sugeridas: cada una debe coincidir con las palabras de su respuesta
const q = {
  remote: (t: Translate) => t("¿Buscas home office?", "Are you open to remote work?"),
  experience: (t: Translate) => t("¿Qué experiencia tienes?", "What experience do you have?"),
  tech: (t: Translate) => t("¿Qué tecnologías usas?", "What technologies do you use?"),
  projects: (t: Translate) => t("Ver proyectos", "See projects"),
  cv: (t: Translate) => t("Descargar CV", "Download résumé"),
  contact: (t: Translate) => t("¿Cómo te contacto?", "How can I contact you?"),
  studies: (t: Translate) => t("¿Qué estudiaste?", "What did you study?"),
  certs: (t: Translate) => t("¿Tienes certificaciones?", "Do you have certifications?"),
  softnext: (t: Translate) => t("¿Qué es Softnext?", "What is Softnext?"),
};

const starters = (t: Translate) => [q.remote, q.experience, q.tech, q.projects, q.cv].map((f) => f(t));

const intents: Intent[] = [
  {
    keys: ["sueldo", "salario", "pretension", "pretensiones", "precio", "costo", "cuesta", "cobra", "cobras", "cuanto", "cotizacion", "presupuesto", "salary", "price", "rate", "cost", "quote"],
    reply: (t) => ({
      text: t("Ese tema se ve mejor directo con Abraham. Escríbele y te responde.", "That's best discussed directly with Abraham. Write to him and he'll reply."),
      links: contactLinks(t),
      next: [q.experience(t), q.cv(t)],
    }),
  },
  {
    keys: ["tienda", "tiendas", "shopify", "ecommerce", "e-commerce", "vender", "ventas", "pagos", "stripe", "store", "stores", "shop", "payments"],
    reply: (t) => ({
      text: t("Ha desarrollado tiendas en Shopify con catálogo por categorías y atención por WhatsApp. Estas están en producción:", "He has built Shopify stores with categorized catalogs and WhatsApp support. These are live:"),
      links: projects.filter((p) => p.category === "tienda" && p.demo).map((p) => ({ label: t(p.title), href: p.demo! })),
      next: [q.tech(t), q.contact(t)],
    }),
  },
  {
    keys: ["softnext", "estudio de desarrollo", "studio", "empresa", "company"],
    reply: (t) => ({
      text: t(
        "Softnext es su iniciativa de desarrollo. Desde ahí construye sistemas administrativos, tiendas en línea, integraciones y automatización para negocios.",
        "Softnext is his development venture. Through it he builds administrative systems, online stores, integrations and automation for businesses."
      ),
      links: [
        { label: "softnext.tech", href: "https://www.softnext.tech" },
        { label: t("Ver más", "See more"), href: "#softnext" },
      ],
      next: [q.projects(t), q.experience(t)],
    }),
  },
  {
    keys: ["servicio", "servicios", "ofreces", "ofrece", "haces", "hace", "pagina", "web", "sitio", "sistema", "sistemas", "automatizar", "automatizacion", "app", "services", "offer", "website", "system", "systems", "automation"],
    reply: (t) => ({
      text: t(
        "Puede aportar en desarrollo de sitios y sistemas web a la medida, tiendas en línea, automatización de procesos e integración de pagos, desde los requerimientos hasta publicarlo.",
        "He can contribute to custom websites and web systems, online stores, process automation and payment integration, from requirements to launch."
      ),
      links: [{ label: t("Qué puede aportar", "What he brings"), href: "#servicios" }],
      next: [q.projects(t), q.experience(t)],
    }),
  },
  {
    keys: ["proyecto", "proyectos", "portafolio", "trabajos", "cliente", "clientes", "marie", "aco", "notaria", "valenne", "padrinos", "novapos", "ejemplos", "project", "projects", "portfolio", "client", "clients", "examples"],
    reply: (t) => ({
      text: t(
        `Tiene ${liveCount} sitios y sistemas en producción, contando los de ${clientCount} clientes y su propio estudio. Los más recientes:`,
        `He has ${liveCount} sites and systems in production, including work for ${clientCount} clients and his own studio. The most recent:`
      ),
      links: [
        ...projects.filter((p) => p.isNew && p.demo).map((p) => ({ label: t(p.title), href: p.demo! })),
        { label: t("Ver todos", "See all"), href: "#proyectos" },
      ],
      next: [q.tech(t), q.softnext(t)],
    }),
  },
  {
    keys: ["tecnologia", "tecnologias", "stack", "lenguaje", "lenguajes", "programas", "habilidades", "react", "angular", "astro", "node", "python", "supabase", "docker", "aws", "cloud", "nube", "technology", "technologies", "skills", "programming"],
    reply: (t) => ({
      text: `${t("Lo que más usa:", "What he uses most:")}\n${technicalSkills
        .map((c) => ({ name: t(c.category), core: c.skills.filter((s) => s.level === "core").map((s) => t(s.name)) }))
        .filter((c) => c.core.length)
        .map((c) => `• ${c.name}: ${c.core.join(", ")}`)
        .join("\n")}`,
      links: [
        { label: t("Ver habilidades", "See skills"), href: "#habilidades" },
        { label: t("Ecosistema", "Ecosystem"), href: "#ecosistema" },
      ],
      next: [q.certs(t), q.projects(t)],
    }),
  },
  {
    keys: ["certificacion", "certificaciones", "certificado", "certificados", "scrum", "oracle", "certification", "certifications", "certificate", "certificates"],
    reply: (t) => ({
      text: certifications.map((c) => `• ${c.title}`).join("\n"),
      links: [{ label: t("Ver credenciales", "See credentials"), href: "#certificaciones" }],
      next: [q.studies(t), q.cv(t)],
    }),
  },
  {
    keys: ["estudiaste", "estudia", "estudio", "estudios", "universidad", "uni", "uaa", "carrera", "egresado", "graduado", "titulo", "promedio", "granada", "egel", "educacion", "study", "studied", "university", "degree", "education", "gpa", "graduate"],
    reply: (t) => ({
      text: t(
        "Terminó Ingeniería en Sistemas Computacionales en la UAA en diciembre de 2026, con promedio de 9.65 y Desempeño Sobresaliente en el EGEL-CENEVAL. En 2025 estuvo de intercambio en la Universidad de Granada.",
        "He completed Computer Systems Engineering at UAA in December 2026, with a 9.65/10 GPA and Outstanding Performance in the EGEL-CENEVAL. In 2025 he was an exchange student at the University of Granada."
      ),
      links: [{ label: t("Ver educación", "See education"), href: "#educacion" }],
      next: [q.remote(t), q.cv(t)],
    }),
  },
  {
    keys: ["experiencia", "trabajado", "anos", "experience", "years", "background"],
    reply: (t) => ({
      text: t(
        "Desarrolla software a la medida como freelance y con Softnext desde 2024, y apoya el área tecnológica de la Notaría 32 desde 2021.",
        "He has built custom software as a freelancer and through Softnext since 2024, and has supported the technology area at Notaría 32 since 2021."
      ),
      links: [{ label: t("Ver experiencia", "See experience"), href: "#experiencia" }],
      next: [q.projects(t), q.cv(t)],
    }),
  },
  {
    keys: ["cv", "curriculum", "resume"],
    reply: (t) => ({
      text: t("Aquí está su CV en PDF. También hay una versión interactiva tipo terminal.", "Here is his résumé as a PDF. There is also an interactive terminal version."),
      links: [
        { label: t("Descargar CV", "Download résumé"), href: t(...cvFiles) },
        { label: t("CV interactivo", "Interactive résumé"), href: "#cv-interactivo" },
      ],
      next: [q.remote(t)],
    }),
  },
  {
    keys: ["disponible", "disponibilidad", "vacante", "empleo", "trabajar", "trabajo", "contratar", "contratarte", "reclutador", "freelance", "home office", "home", "remoto", "remota", "distancia", "hibrido", "presencial", "completo", "tiempo completo", "remote", "available", "availability", "hire", "hiring", "job", "position", "work", "recruiter"],
    reply: (t) => ({
      text: t("Sí. Busca un puesto de desarrollador full stack, remoto o híbrido. Si tienes una vacante, escríbele.", "Yes. He is looking for a full stack developer position, remote or hybrid. If you have an opening, write to him."),
      links: [...contactLinks(t), { label: q.cv(t), href: t(...cvFiles) }],
      next: [q.studies(t), q.projects(t)],
    }),
  },
  {
    keys: ["contacto", "contactar", "contactarte", "correo", "email", "mail", "escribir", "hablar", "linkedin", "github", "whatsapp", "telefono", "numero", "celular", "llamar", "contact", "phone", "call", "reach"],
    reply: (t) => ({
      text: t(
        `Puedes escribirle o llamarle al ${phoneDisplay}, mandar correo a ${EMAIL} o usar el formulario.`,
        `You can message or call him at ${phoneDisplay}, email ${EMAIL} or use the form.`
      ),
      links: [...contactLinks(t), { label: "LinkedIn", href: linkedinUrl }, { label: "GitHub", href: githubUrl }],
    }),
  },
  {
    keys: ["donde", "ubicacion", "ciudad", "vives", "aguascalientes", "where", "location", "located", "city"],
    reply: (t) => ({
      text: t(
        "Está en Aguascalientes, México, y busca trabajo remoto o híbrido. Ya ha entregado proyectos a clientes de otro estado.",
        "He is in Aguascalientes, Mexico, and is looking for remote or hybrid work. He has already delivered projects to clients in another state."
      ),
      next: [q.remote(t), q.contact(t)],
    }),
  },
  {
    keys: ["ingles", "idioma", "idiomas", "english", "spanish", "language", "languages"],
    reply: (t) => ({ text: t("Español nativo e inglés intermedio (B1 / B2).", "Native Spanish and intermediate English (B1 / B2)."), next: [q.studies(t)] }),
  },
  {
    keys: ["bot", "robot", "humano", "ia", "chatgpt", "human", "ai"],
    reply: (t) => ({
      text: t(
        "Soy un asistente con respuestas automáticas, no una persona. Para algo más específico, escríbele directo a Abraham.",
        "I'm an assistant with automatic answers, not a person. For anything more specific, write directly to Abraham."
      ),
      links: contactLinks(t),
    }),
  },
  {
    keys: ["gracias", "perfecto", "genial", "excelente", "thanks", "thank you", "great", "perfect"],
    reply: (t) => ({ text: t("¡Con gusto! Si quieres dar el siguiente paso, aquí está el contacto.", "You're welcome! If you'd like to take the next step, here is the contact info."), links: contactLinks(t) }),
  },
  {
    keys: ["hola", "buenas", "buenos", "hey", "hi", "hello", "que tal"],
    reply: (t) => ({ text: t("¡Hola! ¿Qué te gustaría saber?", "Hi! What would you like to know?"), next: starters(t) }),
  },
];

export const greeting = (lang: Lang): BotReply => {
  const t = translate(lang);
  return {
    text: t(
      "¡Hola! Soy el asistente automático de Abraham. Pregúntame por su experiencia, proyectos o disponibilidad.",
      "Hi! I'm Abraham's automatic assistant. Ask me about his experience, projects or availability."
    ),
    next: starters(t),
  };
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
export function answer(question: string, lang: Lang): BotReply {
  const t = translate(lang);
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
    best?.reply(t) ?? {
      text: t("Esa no me la sé. Puedes preguntarle directo a Abraham o elegir uno de estos temas.", "I don't know that one. You can ask Abraham directly or pick one of these topics."),
      links: contactLinks(t),
      next: starters(t),
    }
  );
}

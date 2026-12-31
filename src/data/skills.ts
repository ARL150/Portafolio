import { tx, type Text } from "@/lib/lang";

/** Qué tan respaldada está cada tecnología. No se usan porcentajes. */
export type Level = "core" | "pro" | "academic" | "tool";

export const levels: { id: Level; label: Text; hint: Text; dot: string }[] = [
  { id: "core", label: "Core stack", hint: tx("Lo que uso con más frecuencia", "What I use most often"), dot: "bg-indigo-500" },
  { id: "pro", label: tx("Experiencia profesional", "Professional experience"), hint: tx("Usado en proyectos reales", "Used in real projects"), dot: "bg-emerald-500" },
  { id: "academic", label: tx("Formación académica", "Academic knowledge"), hint: tx("Visto en la universidad y en cursos", "Learned at university and in courses"), dot: "bg-amber-500" },
  { id: "tool", label: tx("Herramientas", "Additional tools"), hint: tx("También las sé usar", "I also know how to use them"), dot: "bg-gray-400" },
];

export type SkillIcon = "plug" | "code" | "monitor" | "server" | "database" | "cloud" | "devops" | "shop" | "seo" | "tools";

export interface Skill {
  name: Text;
  level: Level;
}

export interface TechCategory {
  category: Text;
  icon: SkillIcon;
  /** Degradado del ícono. */
  color: string;
  skills: Skill[];
}

const core = (...names: Text[]): Skill[] => names.map((name) => ({ name, level: "core" }));
const pro = (...names: Text[]): Skill[] => names.map((name) => ({ name, level: "pro" }));
const academic = (...names: Text[]): Skill[] => names.map((name) => ({ name, level: "academic" }));
const tool = (...names: Text[]): Skill[] => names.map((name) => ({ name, level: "tool" }));

export const technicalSkills: TechCategory[] = [
  {
    category: tx("Lenguajes", "Languages"),
    icon: "code",
    color: "from-blue-500 to-cyan-500",
    skills: [...core("JavaScript", "TypeScript", "SQL"), ...academic("Python", "C++", "C", "C#", "Java", tx("Ensamblador", "Assembly"))],
  },
  {
    category: "Frontend",
    icon: "monitor",
    color: "from-sky-500 to-cyan-500",
    skills: [
      ...core("React", "Next.js", "Astro", "Tailwind CSS", "HTML5", "CSS3", tx("Diseño responsivo", "Responsive design")),
      ...pro("Angular", "Framer Motion", "GSAP", tx("Apps instalables (PWA)", "Installable apps (PWA)"), tx("Accesibilidad web", "Web accessibility")),
      ...academic("React Native", "Vite", "Recharts", "PyQt"),
    ],
  },
  {
    category: "Backend",
    icon: "server",
    color: "from-sky-500 to-indigo-500",
    skills: [
      ...core("Node.js", "REST APIs"),
      ...pro("Express.js", tx("Integración de APIs", "API integrations"), tx("Autenticación", "Authentication"), "OAuth 2.0", tx("Tareas programadas (cron)", "Scheduled jobs (cron)"), tx("Desarrollo del lado del servidor", "Server-side development"), "WebSockets", tx("Generación de PDF y Word", "PDF and Word generation")),
      ...academic("FastAPI", ".NET"),
      ...tool("GraphQL", "Strapi"),
    ],
  },
  {
    category: tx("Bases de datos y BaaS", "Databases & BaaS"),
    icon: "database",
    color: "from-emerald-500 to-teal-500",
    skills: [
      ...core("Supabase", "PostgreSQL"),
      ...pro("Firebase", tx("Diseño de bases de datos", "Database design"), tx("Modelado de datos", "Data modeling"), tx("Permisos por rol (RLS)", "Role-based access (RLS)")),
      ...academic("MongoDB", "MySQL", "Microsoft SQL Server", tx("Bases de datos en tiempo real", "Real-time databases")),
    ],
  },
  {
    category: tx("Cloud y hosting", "Cloud & hosting"),
    icon: "cloud",
    color: "from-orange-500 to-amber-500",
    skills: [
      ...core("Vercel", tx("Despliegue en la nube", "Cloud deployment"), tx("Dominios y DNS", "Domains & DNS")),
      ...pro("Hostinger", "GoDaddy", tx("HTTPS y Let's Encrypt", "HTTPS & Let's Encrypt"), "Firebase Hosting", "Vercel Blob", tx("Servidores VPS", "VPS servers"), "cPanel"),
      ...academic("AWS (AWS Academy)", "Oracle Cloud"),
      ...tool("Cloudflare", "Google Cloud", "Railway", "Render"),
    ],
  },
  {
    category: tx("DevOps e infraestructura", "DevOps & infrastructure"),
    icon: "devops",
    color: "from-indigo-500 to-blue-500",
    skills: [
      ...core("Git", "GitHub"),
      ...pro(tx("Despliegue continuo", "Continuous deployment"), tx("Variables de entorno", "Environment variables"), tx("Configuración de servidores", "Server configuration")),
      ...academic("Docker", "GitHub Actions (CI/CD)", "Linux", tx("Virtualización", "Virtualization"), "Cisco Packet Tracer", tx("Pruebas con pytest y Vitest", "Testing with pytest and Vitest")),
    ],
  },
  {
    category: tx("Integraciones y correo", "Integrations & email"),
    icon: "plug",
    color: "from-cyan-500 to-blue-500",
    skills: pro("Brevo", "Resend", "Formspree", "Google Calendar API", "Google Meet", "WhatsApp", "Google Maps", "ElevenLabs", "Vercel Analytics", tx("Recordatorios automáticos", "Automatic reminders"), "Chatbots"),
  },
  {
    category: tx("E-commerce y negocio", "E-commerce & business"),
    icon: "shop",
    color: "from-green-500 to-emerald-500",
    skills: pro(
      "Shopify",
      "Liquid",
      "Odoo",
      "Stripe",
      tx("Pagos en línea", "Online payments"),
      tx("Control de inventario", "Inventory management"),
      tx("Automatización de procesos", "Business process automation"),
      tx("Sistemas administrativos", "Administrative systems")
    ),
  },
  {
    category: tx("Marketing digital y SEO", "Digital marketing & SEO"),
    icon: "seo",
    color: "from-rose-500 to-red-500",
    skills: pro(tx("SEO técnico", "Technical SEO"), tx("Datos estructurados (Schema.org)", "Structured data (Schema.org)"), "Google Search Console", "Google Business", "PageSpeed Insights", "Meta Business Suite", "Meta Ads", tx("Optimización de catálogos", "Catalog optimization")),
  },
  {
    category: tx("Herramientas de desarrollo", "Development tools"),
    icon: "tools",
    color: "from-slate-500 to-gray-600",
    skills: tool("Visual Studio Code", "Visual Studio", "Postman", "npm", "ESLint", "Selenium", "MATLAB", "Figma"),
  },
];

export interface SoftSkill {
  title: Text;
  icon: "chat" | "compass" | "puzzle" | "layers" | "globe" | "book";
  color: string;
  text: Text;
  /** Hecho concreto que lo respalda. */
  proof: Text;
}

export const softSkills: SoftSkill[] = [
  {
    title: tx("Comunicación con clientes", "Client communication"),
    icon: "chat",
    color: "from-rose-500 to-orange-500",
    text: tx("Escucho a personas sin perfil técnico y convierto lo que necesitan en especificaciones claras.", "I listen to non-technical people and turn what they need into clear specifications."),
    proof: tx("Trato directo con cada cliente de Softnext", "Direct contact with every Softnext client"),
  },
  {
    title: tx("Autonomía", "Autonomy"),
    icon: "compass",
    color: "from-indigo-500 to-blue-500",
    text: tx("Llevo un proyecto de principio a fin sin que tengan que estar detrás de mí.", "I take a project from start to finish without needing to be chased."),
    proof: tx("Freelance desde 2024, a la par de la carrera", "Freelancing since 2024, alongside my degree"),
  },
  {
    title: tx("Resolución de problemas", "Problem solving"),
    icon: "puzzle",
    color: "from-emerald-500 to-teal-500",
    text: tx("Busco la causa antes de programar y elijo la solución más simple que funcione.", "I look for the cause before coding and choose the simplest solution that works."),
    proof: tx("Pasé el control en papel de una notaría a un sistema digital", "Moved a notary's paper tracking to a digital system"),
  },
  {
    title: tx("Organización y entregas", "Organization and delivery"),
    icon: "layers",
    color: "from-amber-500 to-orange-500",
    text: tx("Divido el trabajo en etapas, priorizo y dejo claro qué se entrega en cada una.", "I split work into stages, prioritize and make clear what each one delivers."),
    proof: tx("Certificado en fundamentos de Scrum", "Certified in Scrum fundamentals"),
  },
  {
    title: tx("Adaptabilidad", "Adaptability"),
    icon: "globe",
    color: "from-sky-500 to-indigo-500",
    text: tx("Me acomodo rápido a otros equipos, formas de trabajo y lugares.", "I adjust quickly to other teams, ways of working and places."),
    proof: tx("Intercambio en la Universidad de Granada, España", "Exchange at the University of Granada, Spain"),
  },
  {
    title: tx("Aprendizaje continuo", "Continuous learning"),
    icon: "book",
    color: "from-cyan-500 to-teal-500",
    text: tx("Aprendo por mi cuenta lo que el proyecto pide y lo llevo a la práctica.", "I teach myself what the project needs and put it into practice."),
    proof: tx("Cuatro credenciales obtenidas en 2026", "Four credentials earned in 2026"),
  },
];

/** Otras cualidades, sin tarjeta propia. */
export const moreSoftSkills: Text[] = [
  tx("Trabajo en equipo", "Teamwork"),
  tx("Atención al detalle", "Attention to detail"),
  tx("Pensamiento crítico", "Critical thinking"),
  tx("Apertura a la retroalimentación", "Openness to feedback"),
  tx("Gestión del tiempo", "Time management"),
  tx("Trabajo bajo presión", "Working under pressure"),
  tx("Creatividad", "Creativity"),
  tx("Empatía", "Empathy"),
  tx("Iniciativa", "Initiative"),
  tx("Responsabilidad", "Responsibility"),
  tx("Documentación clara", "Clear documentation"),
];

/** Escala del Marco Común Europeo. */
export const languageScale = ["A1", "A2", "B1", "B2", "C1", "C2"];

export interface Language {
  lang: Text;
  level: Text;
  /** Escalones alcanzados de `languageScale`; .5 marca uno en curso. */
  steps: number;
  native?: boolean;
  greeting: string;
  color: string;
  facts: Text[];
}

export const languages: Language[] = [
  {
    lang: tx("Español", "Spanish"),
    level: tx("Nativo", "Native"),
    steps: 6,
    native: true,
    greeting: "¡Hola!",
    color: "from-emerald-600 to-teal-700",
    facts: [tx("Mi lengua materna.", "My mother tongue."), tx("Trato con clientes en México y estudios en España.", "Client work in Mexico and studies in Spain.")],
  },
  {
    lang: tx("Inglés", "English"),
    level: tx("Intermedio (B1 / B2)", "Intermediate (B1 / B2)"),
    steps: 3.5,
    greeting: "Hello!",
    color: "from-indigo-600 to-blue-700",
    facts: [tx("Comprensión y comunicación a nivel intermedio.", "Intermediate comprehension and communication."), tx("Este portafolio también está completo en inglés.", "This portfolio is fully available in English and Spanish.")],
  },
];

export type ProjectCategory = "tienda" | "web" | "propio";

export interface Project {
  title: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  github?: string;
  demo?: string;
  /** Cliente recién entregado: muestra la etiqueta "Nuevo". */
  isNew?: boolean;
  /** Cliente o negocio para el que se hizo (proyectos reales). */
  client?: string;
  /** Captura del sitio en /public. */
  image?: string;
  /** "live": sitio publicado. "soon": publicado en modo pre-lanzamiento. */
  status?: "live" | "soon";
}

export const projects: Project[] = [
  {
    title: "MARIE Clothing",
    client: "Tienda de ropa de marca · Aguascalientes",
    description:
      "Tienda en línea de ropa y bolsas de marca originales para mujer y hombre. Identidad en vino y dorado, catálogo por categorías con vista rápida, envíos a todo México, entrega local y atención por WhatsApp.",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://marie.com.mx/",
    image: "/images/projects/marie.webp",
    status: "live",
    isNew: true,
  },
  {
    title: "ACO Consultores",
    client: "Consultoría empresarial · Xalapa, Veracruz",
    description:
      "Sitio de una firma de consultoría empresarial: servicios, metodología por etapas y solicitud de asesoría. Bilingüe español e inglés, instalable como app, con panel de accesibilidad y SEO local.",
    stack: ["Astro", "Tailwind CSS", "JavaScript", "Vercel"],
    category: "web",
    demo: "https://www.acoconsultor.com.mx/",
    image: "/images/projects/aco.webp",
    status: "live",
    isNew: true,
  },
  {
    title: "Sistema de control de escrituras",
    client: "Notaría Pública No. 32 · Aguascalientes",
    description:
      "Sistema interno a la medida para el control de escrituras, trámites y registro de la notaría. Acceso exclusivo para el personal con usuarios administrados, conexión cifrada y modo claro/oscuro. Sustituyó el control en papel por un flujo digital con historial de cambios.",
    stack: ["Astro", "TypeScript", "Supabase", "PostgreSQL"],
    category: "web",
    demo: "https://sistema.notaria32ags.com.mx/",
    image: "/images/projects/notaria32-sistema.webp",
    status: "live",
  },
  {
    title: "Sitio web institucional",
    client: "Notaría Pública No. 32 · Aguascalientes",
    description:
      "Sitio oficial de una notaría con más de 20 años en Aguascalientes: catálogo de servicios notariales, sección de nosotros, blog, contacto directo por WhatsApp y diseño responsivo.",
    stack: ["Angular", "TypeScript", "CSS"],
    category: "web",
    demo: "https://notaria32ags.com.mx/home",
    github: "https://github.com/ARL150/Notaria-32",
    image: "/images/projects/notaria32-sitio.webp",
    status: "live",
  },
  {
    title: "New Project Store",
    client: "Tienda de moda urbana · Aguascalientes",
    description:
      "Tienda en línea de gorras, ropa, skin care y suplementos con envíos a todo México. Tema personalizado, catálogo por colecciones, pagos con tarjeta y Apple Pay, popup de suscripción con cupón de bienvenida y atención por WhatsApp.",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://newprojectstore.com.mx/",
    image: "/images/projects/newprojectstore.webp",
    status: "live",
  },
  {
    title: "Valenne Jewelry",
    client: "Joyería · Xalapa, Veracruz",
    description:
      "Tienda en línea de joyería femenina con envíos a todo México. Identidad visual elegante en tonos dorados, catálogo por categorías (anillos, collares, aretes y pulseras), pago seguro y atención directa por WhatsApp.",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://valenne.com.mx/",
    image: "/images/projects/valenne.webp",
    status: "live",
  },
  {
    title: "Softnext",
    description:
      "Mi propio estudio de desarrollo: sistemas web, paneles administrativos, automatización de procesos e integraciones a la medida para negocios. Desde aquí desarrollé los proyectos para Notaría 32, New Project Store, Valenne, MARIE y ACO Consultores.",
    stack: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
    category: "propio",
    client: "Mi estudio de desarrollo · Fundador",
    demo: "https://www.softnext.tech/",
    image: "/images/projects/softnext.webp",
    status: "live",
  },
  {
    title: "NovaPOS",
    description:
      "Proyecto de bases de datos distribuidas: simula una cadena de tiendas con 10 sucursales en 3 nodos primarios más un nodo de recuperación global, replicación automática y control de acceso por roles.",
    stack: ["FastAPI", "Python", "React", "TypeScript", "MongoDB", "Docker"],
    category: "propio",
    github: "https://github.com/ARL150/NovaPOS",
  },
  {
    title: "Plataforma de gestión para tienda en línea",
    description:
      "Catálogo de productos, control de inventario y panel de administración de pedidos para un negocio del sector comercial. Integración de pagos con Stripe y optimización SEO con Google Search Console.",
    stack: ["React", "Node.js", "Firebase", "Stripe"],
    category: "tienda",
  },
];

const live = projects.filter((p) => p.status === "live");

/** Sitios y sistemas publicados hoy. */
export const liveCount = live.length;

/** Clientes distintos con al menos un proyecto publicado (sin contar los propios). */
export const clientCount = new Set(
  live.filter((p) => p.category !== "propio").map((p) => p.client)
).size;

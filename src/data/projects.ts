import { tx, type Text } from "@/lib/lang";

export type ProjectCategory = "tienda" | "web" | "propio";

/** Caso completo: se abre desde la tarjeta con "Ver caso completo". */
export interface CaseStudy {
  problem: Text;
  built: Text;
  features: Text[];
  result: Text;
}

export interface Project {
  id: string;
  title: Text;
  description: Text;
  stack: string[];
  category: ProjectCategory;
  study: CaseStudy;
  github?: string;
  demo?: string;
  /** Cliente recién entregado: muestra la etiqueta "Nuevo". */
  isNew?: boolean;
  /** Sistema de operación interna, no un sitio informativo. */
  enterprise?: boolean;
  /** Cliente o negocio para el que se hizo (proyectos reales). */
  client?: Text;
  /** Captura del sitio en /public. */
  image?: string;
  /** "live": sitio publicado. "soon": publicado en modo pre-lanzamiento. */
  status?: "live" | "soon";
}

export const projects: Project[] = [
  {
    id: "notaria-sistema",
    title: tx("Sistema de gestión notarial", "Notary management system"),
    client: "Notaría Pública No. 32 · Aguascalientes",
    enterprise: true,
    description: tx(
      "Plataforma interna que lleva la operación diaria de una notaría: escrituras, trámites, expedientes, agenda y contabilidad, con permisos distintos para cada puesto.",
      "Internal platform that runs a notary office day to day: deeds, filings, case files, scheduling and accounting, with different permissions for each role."
    ),
    stack: ["Astro", "JavaScript", "Supabase", "PostgreSQL", "Vercel"],
    category: "web",
    demo: "https://sistema.notaria32ags.com.mx/",
    image: "/images/projects/notaria32-sistema.webp",
    status: "live",
    study: {
      problem: tx(
        "El control de escrituras y trámites se llevaba en papel, así que era difícil saber en qué etapa iba cada asunto y quién lo tenía.",
        "Deeds and filings were tracked on paper, which made it hard to know the stage of each matter and who was handling it."
      ),
      built: tx(
        "La aplicación web completa: modelo de datos en PostgreSQL, reglas de acceso, interfaz y despliegue. También migré la información de la versión de escritorio anterior.",
        "The whole web application: PostgreSQL data model, access rules, interface and deployment. I also migrated the data from the earlier desktop version."
      ),
      features: [
        tx("Captura, consulta y seguimiento de escrituras", "Deed registration, search and tracking"),
        tx("Ingresos, rechazos y salidas del Registro Público", "Public Registry submissions, rejections and releases"),
        tx("Expedientes y agenda de citas de firma", "Case files and signing appointments"),
        tx("Recibos, gastos, nóminas y presupuestos en PDF", "Receipts, expenses, payroll and PDF quotes"),
        tx("Roles por usuario aplicados en la base de datos", "User roles enforced in the database"),
        tx("Bitácora de cambios y respaldos", "Change log and backups"),
      ],
      result: tx(
        "En uso por el personal de la notaría. Sustituyó el control en papel por un flujo digital con historial.",
        "In use by the notary staff. It replaced paper tracking with a digital workflow that keeps a history."
      ),
    },
  },
  {
    id: "softnext",
    title: "Softnext",
    client: tx("Mi estudio de desarrollo · Fundador", "My development studio · Founder"),
    description: tx(
      "Mi iniciativa de desarrollo: sistemas web, paneles administrativos, automatización e integraciones a la medida para negocios.",
      "My development venture: web systems, admin panels, automation and custom integrations for businesses."
    ),
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Brevo", "Google Calendar"],
    category: "propio",
    demo: "https://www.softnext.tech/",
    image: "/images/projects/softnext-inicio.webp",
    status: "live",
    study: {
      problem: tx("Muchos negocios trabajan con hojas de cálculo, papel o programas que no se adaptan a su forma de operar.", "Many businesses rely on spreadsheets, paper or software that doesn't fit how they work."),
      built: tx("La marca, el sitio y la forma de trabajo: descubrimiento, diseño, desarrollo, pruebas, entrega y soporte.", "The brand, the website and the process: discovery, design, development, testing, delivery and support."),
      features: [
        tx("Catálogo de servicios con su proceso", "Service catalog with its process"),
        tx("Citas con Google Calendar y enlace de Google Meet", "Appointments with Google Calendar and a Google Meet link"),
        tx("Confirmaciones y recordatorios por correo con Brevo", "Email confirmations and reminders with Brevo"),
        tx("Casos de clientes reales", "Real client case studies"),
        tx("Asistente con respuestas automáticas", "Assistant with automatic answers"),
      ],
      result: tx("Desde aquí desarrollé los proyectos de clientes de este portafolio.", "The client projects in this portfolio were built from here."),
    },
  },
  {
    id: "aco",
    title: "ACO Consultores",
    client: tx("Consultoría empresarial · Xalapa, Veracruz", "Business consulting · Xalapa, Veracruz"),
    description: tx(
      "Plataforma corporativa bilingüe de una firma de consultoría: servicios, metodología por etapas y solicitud de asesoría, instalable como app.",
      "Bilingual corporate platform for a consulting firm: services, step-by-step methodology and consultation requests, installable as an app."
    ),
    stack: ["Astro", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "web",
    demo: "https://www.acoconsultor.com.mx/",
    image: "/images/projects/aco.webp",
    status: "live",
    isNew: true,
    study: {
      problem: tx(
        "La firma necesitaba explicar servicios especializados con claridad y recibir solicitudes de asesoría en español y en inglés.",
        "The firm needed to explain specialized services clearly and receive consultation requests in Spanish and English."
      ),
      built: tx(
        "El sitio completo, desde la estructura de contenido hasta la función de servidor que valida las solicitudes.",
        "The entire site, from the content structure to the server function that validates requests."
      ),
      features: [
        tx("Versión en español y en inglés con selector de idioma", "Spanish and English versions with a language switcher"),
        tx("Solicitud de asesoría validada también en el servidor", "Consultation requests validated on the server as well"),
        tx("Instalable como aplicación (PWA)", "Installable as an app (PWA)"),
        tx("Panel de accesibilidad: texto, contraste y animaciones", "Accessibility panel: text, contrast and motion"),
        tx("SEO local y mapa de ubicación", "Local SEO and location map"),
      ],
      result: tx("Publicado en su propio dominio y atendiendo solicitudes por WhatsApp.", "Live on its own domain, with requests handled through WhatsApp."),
    },
  },
  {
    id: "novapos",
    title: "NovaPOS",
    client: tx("Proyecto académico · UAA 2026", "Academic project · UAA 2026"),
    enterprise: true,
    description: tx(
      "Punto de venta distribuido que simula una cadena de tiendas con 10 sucursales y 4 nodos de MongoDB con replicación automática.",
      "Distributed point of sale that simulates a chain of 10 stores running on 4 MongoDB nodes with automatic replication."
    ),
    stack: ["FastAPI", "Python", "React", "TypeScript", "MongoDB", "Docker"],
    category: "propio",
    github: "https://github.com/ARL150/NovaPOS",
    study: {
      problem: tx("Una cadena de tiendas debe seguir vendiendo aunque falle uno de sus servidores.", "A store chain has to keep selling even when one of its servers fails."),
      built: tx("El sistema de ventas sobre una base de datos distribuida: 3 nodos primarios y uno de recuperación global.", "The sales system on top of a distributed database: 3 primary nodes and one for global recovery."),
      features: [
        tx("Fragmentación de datos por sucursal", "Data fragmentation by store"),
        tx("Replicación automática y operación desde respaldos", "Automatic replication and failover to backups"),
        tx("Ventas con descuento de inventario", "Sales with inventory updates"),
        tx("Reportes de ventas e inventario bajo", "Sales and low-stock reports"),
        tx("Acceso por roles: administrador, supervisor, gerente y cajero", "Role-based access: admin, supervisor, manager and cashier"),
      ],
      result: tx("Proyecto final de Bases de Datos Distribuidas, con el código publicado en GitHub.", "Final project for Distributed Databases, with the code published on GitHub."),
    },
  },
  {
    id: "marie",
    title: "MARIE Clothing",
    client: tx("Tienda de ropa de marca · Aguascalientes", "Brand-name clothing store · Aguascalientes"),
    description: tx(
      "Tienda en línea de ropa y bolsas de marca originales para mujer y hombre, con identidad en vino y dorado y envíos a todo México.",
      "Online store for original brand-name clothing and bags for women and men, with a burgundy and gold identity and shipping across Mexico."
    ),
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://marie.com.mx/",
    image: "/images/projects/marie.webp",
    status: "live",
    isNew: true,
    study: {
      problem: tx("La marca necesitaba un canal propio para mostrar su catálogo y vender fuera de su ciudad.", "The brand needed its own channel to show its catalog and sell beyond its city."),
      built: tx("La tienda en Shopify con un diseño a la medida de la marca y la organización del catálogo.", "The Shopify store with a design tailored to the brand, plus the catalog structure."),
      features: [
        tx("Catálogo por categorías con vista rápida", "Catalog by category with quick view"),
        tx("Envíos nacionales y entrega local", "Nationwide shipping and local delivery"),
        tx("Atención por WhatsApp", "WhatsApp support"),
        tx("Diseño pensado primero para celular", "Mobile-first design"),
      ],
      result: tx("Tienda en producción con su propio dominio.", "Store in production on its own domain."),
    },
  },
  {
    id: "new-project",
    title: "New Project Store",
    client: tx("Tienda de moda urbana · Aguascalientes", "Streetwear store · Aguascalientes"),
    description: tx(
      "Tienda en línea de gorras, ropa, skin care y suplementos con envíos a todo México y pagos con tarjeta y Apple Pay.",
      "Online store for caps, clothing, skin care and supplements, with shipping across Mexico and card and Apple Pay payments."
    ),
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://newprojectstore.com.mx/",
    image: "/images/projects/newprojectstore.webp",
    status: "live",
    study: {
      problem: tx("Vender varias líneas de producto muy distintas en una sola tienda sin que el cliente se pierda.", "Selling several very different product lines in one store without confusing the customer."),
      built: tx("Un tema de Shopify personalizado, las colecciones y la configuración de pagos.", "A customized Shopify theme, the collections and the payment setup."),
      features: [
        tx("Catálogo por colecciones", "Catalog organized by collections"),
        tx("Pagos con tarjeta y Apple Pay", "Card and Apple Pay payments"),
        tx("Suscripción con cupón de bienvenida", "Sign-up with a welcome coupon"),
        tx("Atención por WhatsApp", "WhatsApp support"),
      ],
      result: tx("Tienda en producción con envíos a todo el país.", "Store in production, shipping nationwide."),
    },
  },
  {
    id: "valenne",
    title: "VALENNE Jewelry",
    client: tx("Joyería · Xalapa, Veracruz", "Jewelry · Xalapa, Veracruz"),
    description: tx(
      "Tienda en línea de joyería femenina con envíos a todo México e identidad visual elegante en tonos dorados.",
      "Online women's jewelry store with shipping across Mexico and an elegant visual identity in gold tones."
    ),
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    category: "tienda",
    demo: "https://valenne.com.mx/",
    image: "/images/projects/valenne.webp",
    status: "live",
    study: {
      problem: tx("La joyería necesitaba una tienda que transmitiera confianza y dejara ver el detalle de cada pieza.", "The jeweler needed a store that builds trust and shows the detail of each piece."),
      built: tx("La tienda en Shopify, su identidad visual en línea y la estructura del catálogo.", "The Shopify store, its online visual identity and the catalog structure."),
      features: [
        tx("Categorías de anillos, collares, aretes y pulseras", "Categories for rings, necklaces, earrings and bracelets"),
        tx("Pago seguro en línea", "Secure online checkout"),
        tx("Atención directa por WhatsApp", "Direct WhatsApp support"),
      ],
      result: tx("Tienda en producción con su propio dominio.", "Store in production on its own domain."),
    },
  },
  {
    id: "robledo-legal",
    title: "Robledo Asesoría Jurídica",
    client: tx("Despacho jurídico · Aguascalientes", "Law practice · Aguascalientes"),
    description: tx(
      "Sitio para un abogado con agenda de citas, asistente guiado y 16 áreas de práctica. Cada consulta llega ordenada por WhatsApp.",
      "Website for a lawyer with appointment scheduling, a guided assistant and 16 practice areas. Every inquiry arrives organized on WhatsApp."
    ),
    stack: ["Astro", "TypeScript", "CSS", "PWA", "Vercel"],
    category: "web",
    demo: "https://www.robledolegal.mx/",
    image: "/images/projects/robledo-legal.webp",
    status: "live",
    isNew: true,
    study: {
      problem: tx("Quien busca un abogado no siempre sabe qué área necesita ni qué datos compartir en el primer mensaje.", "People looking for a lawyer don't always know which practice area they need or what to share in the first message."),
      built: tx("El sitio completo, un asistente de preguntas guiadas y una agenda que prepara la solicitud de cita.", "The full website, a guided-question assistant and a scheduler that prepares the appointment request."),
      features: [
        tx("Agenda con horarios y días festivos de México", "Scheduler with business hours and Mexican public holidays"),
        tx("Asistente guiado y buscador por situación", "Guided assistant and search by situation"),
        tx("Panel de accesibilidad: contraste, tamaño y espaciado de texto", "Accessibility panel: contrast, text size and spacing"),
        tx("Datos estructurados para Google e instalación como app", "Structured data for Google and app install"),
      ],
      result: tx("En producción con su propio dominio. Los formularios no guardan datos en ningún servidor.", "In production on its own domain. Forms don't store data on any server."),
    },
  },
  {
    id: "padrinos",
    title: "Padrinos Barber Shop",
    client: tx("Barbería · Aguascalientes", "Barbershop · Aguascalientes"),
    description: tx(
      "Sitio con solicitud de citas para una barbería: el cliente elige servicio, barbero y horario, y la solicitud llega lista por WhatsApp.",
      "Website with appointment requests for a barbershop: customers pick a service, barber and time, and the request arrives ready on WhatsApp."
    ),
    stack: ["Astro", "TypeScript", "Tailwind CSS", "Vercel"],
    category: "web",
    demo: "https://www.padrinosbarbershop.com.mx/",
    image: "/images/projects/padrinos.webp",
    status: "live",
    isNew: true,
    study: {
      problem: tx("Pedir una cita por mensaje tomaba varias idas y vueltas para definir servicio, barbero y horario.", "Booking by message took several back-and-forths to settle the service, barber and time."),
      built: tx("El sitio y un flujo de solicitud de citas que se abre desde cualquier parte de la página.", "The website and a booking request flow that opens from anywhere on the page."),
      features: [
        tx("Solicitud de cita con servicio, barbero, día y hora", "Appointment request with service, barber, day and time"),
        tx("Horarios, descansos y días festivos configurables", "Configurable hours, breaks and holidays"),
        tx("Mensaje de WhatsApp con todos los datos", "WhatsApp message with all the details"),
        tx("Galería, chatbot e instalación como app", "Gallery, chatbot and app install"),
      ],
      result: tx("En producción. El equipo confirma cada cita por WhatsApp.", "In production. The team confirms each appointment through WhatsApp."),
    },
  },
  {
    id: "notaria-sitio",
    title: tx("Sitio web institucional", "Institutional website"),
    client: "Notaría Pública No. 32 · Aguascalientes",
    description: tx(
      "Sitio oficial de una notaría con más de 20 años en Aguascalientes: servicios notariales, sección de nosotros, blog y contacto por WhatsApp.",
      "Official website of a notary office with more than 20 years in Aguascalientes: notary services, about section, blog and WhatsApp contact."
    ),
    stack: ["Angular", "TypeScript", "CSS"],
    category: "web",
    demo: "https://notaria32ags.com.mx/",
    github: "https://github.com/ARL150/Notaria-32",
    image: "/images/projects/notaria32-sitio-nuevo.webp",
    status: "live",
    study: {
      problem: tx("La notaría necesitaba informar sus servicios y facilitar el primer contacto.", "The notary office needed to present its services and make first contact easier."),
      built: tx("El sitio completo en Angular, adaptado a celular y computadora: servicios por área, pasos del trámite, documentos que hay que preparar y blog.", "The whole Angular website for phone and desktop: services by area, filing steps, documents to prepare and a blog."),
      features: [
        tx("Catálogo de servicios notariales por área", "Notary services catalog by area"),
        tx("Formulario que se envía por WhatsApp", "Form that sends through WhatsApp"),
        tx("Asistente de preguntas", "Question assistant"),
        tx("Opciones de accesibilidad: tamaño de texto, contraste y lectura en voz alta", "Accessibility options: text size, contrast and read aloud"),
        tx("Aviso de horario de atención en vivo", "Live opening-hours notice"),
        tx("Se puede instalar como app", "Installable as an app"),
      ],
      result: tx("Publicado como sitio oficial de la notaría.", "Live as the notary's official website."),
    },
  },
  {
    id: "greontrack",
    title: "GreonTrack",
    client: tx("Tesina en equipo · UAA 2026", "Team thesis project · UAA 2026"),
    description: tx(
      "Plataforma para entender y bajar el consumo eléctrico del hogar: kWh, costo y huella de carbono por dispositivo.",
      "Platform to understand and reduce home energy use: kWh, cost and carbon footprint per device."
    ),
    stack: ["React", "TypeScript", "Vite", "Supabase", "Node.js", "Python", "ElevenLabs"],
    category: "propio",
    github: "https://github.com/AlexCedeno-dev/GreonTrack-Frontend",
    demo: "https://alexcedeno-dev.github.io/GreonTrack-Frontend/",
    image: "/images/projects/greontrack.webp",
    study: {
      problem: tx("El recibo de luz dice cuánto se gastó, pero no qué aparato lo provocó.", "The electricity bill shows how much was spent, but not which device caused it."),
      built: tx("En equipo hicimos la aplicación web, la API, un agente que reporta horas de uso y un escáner de red local. Yo trabajé sobre todo en la aplicación web: «Mi casa» interactiva, la voz de la mascota y el monitor de red.", "As a team we built the web app, the API, an agent that reports hours of use and a local network scanner. I worked mainly on the web app: the interactive “My home”, the mascot's voice and the network monitor."),
      features: [
        tx("«Mi casa»: hogar interactivo con recibo de CFE y paneles solares", "“My home”: interactive house with an electricity bill and solar panels"),
        tx("Mascota que lee consejos en voz alta con ElevenLabs", "Mascot that reads tips aloud with ElevenLabs"),
        tx("Panel con gráficas por periodo y por dispositivo", "Dashboard with charts by period and device"),
        tx("Recomendaciones de ahorro personalizadas", "Personalized saving recommendations"),
        tx("Reportes en PDF y CSV", "PDF and CSV reports"),
        tx("Detección de dispositivos en la red local", "Device detection on the local network"),
      ],
      result: tx("Tesina de la carrera, publicada en línea. Cada persona ve solo sus propios datos.", "Degree thesis project, published online. Each person sees only their own data."),
    },
  },
  {
    id: "netsecure",
    title: "NetSecure",
    client: tx("Proyecto académico · UAA 2026", "Academic project · UAA 2026"),
    description: tx(
      "Plataforma que diseña, genera, analiza y verifica una red segura de 9 oficinas en Cisco Packet Tracer.",
      "Platform that designs, generates, analyzes and verifies a secure 9-office network in Cisco Packet Tracer."
    ),
    stack: ["Python", "React", "TypeScript", "WebSockets", "Cisco"],
    category: "propio",
    study: {
      problem: tx("Revisar a mano una red con decenas de reglas de acceso es lento y deja pasar errores.", "Checking a network with dozens of access rules by hand is slow and lets errors through."),
      built: tx("El diseño de la red y la herramienta que la genera, la analiza y prueba sus reglas.", "The network design and the tool that generates it, analyzes it and tests its rules."),
      features: [
        tx("VLAN, VLSM y ruteo con enlace de respaldo", "VLANs, VLSM and routing with a backup link"),
        tx("66 listas de control de acceso (ACL)", "66 access control lists (ACLs)"),
        tx("Simulador de tráfico salto por salto", "Hop-by-hop traffic simulator"),
        tx("Pruebas automáticas de las políticas", "Automated policy tests"),
      ],
      result: tx("Proyecto final de Seguridad en Sistemas II.", "Final project for Systems Security II."),
    },
  },
  {
    id: "tv-hub",
    title: "TV Hub",
    client: tx("Desarrollo propio · Softnext", "Own product · Softnext"),
    description: tx(
      "Control remoto web para televisiones Samsung, LG y Roku en la misma red WiFi, instalable en el celular.",
      "Web remote control for Samsung, LG and Roku TVs on the same WiFi network, installable on a phone."
    ),
    stack: ["Astro", "React", "TypeScript", "Node.js", "Express", "WebSockets"],
    category: "propio",
    study: {
      problem: tx("Cada marca de televisión usa su propio control y su propio protocolo.", "Every TV brand uses its own remote and its own protocol."),
      built: tx("La aplicación web y un servicio local que traduce cada acción al protocolo de cada marca.", "The web app and a local service that translates each action into each brand's protocol."),
      features: [
        tx("Control completo, apps y teclado", "Full remote, apps and keyboard"),
        tx("Encendido y apagado por red", "Power on and off over the network"),
        tx("Estado en tiempo real por WebSocket", "Real-time status over WebSocket"),
        tx("Temporizador y apagado de todas las pantallas", "Timer and power-off for every screen"),
      ],
      result: tx("Funciona en red local con varias marcas desde una sola pantalla.", "Runs on a local network and handles several brands from one screen."),
    },
  },
  {
    id: "gestion-tienda",
    title: tx("Plataforma de gestión para tienda en línea", "Online store management platform"),
    client: tx("Negocio del sector comercial", "Retail business"),
    enterprise: true,
    description: tx(
      "Catálogo de productos, control de inventario y panel de pedidos para un negocio del sector comercial, con pagos en línea.",
      "Product catalog, inventory control and order dashboard for a retail business, with online payments."
    ),
    stack: ["React", "Node.js", "Firebase", "Stripe"],
    category: "tienda",
    study: {
      problem: tx("El negocio necesitaba manejar productos, existencias y pedidos en un solo lugar.", "The business needed to manage products, stock and orders in one place."),
      built: tx("El catálogo, el control de inventario y el panel de administración de pedidos.", "The catalog, the inventory control and the order management dashboard."),
      features: [
        tx("Catálogo e inventario", "Catalog and inventory"),
        tx("Administración de pedidos", "Order management"),
        tx("Pagos en línea con Stripe", "Online payments with Stripe"),
        tx("Catálogo optimizado con Google Search Console", "Catalog optimized with Google Search Console"),
      ],
      result: tx("Centralizó catálogo, existencias y pedidos en un panel.", "Brought catalog, stock and orders together in one dashboard."),
    },
  },
];

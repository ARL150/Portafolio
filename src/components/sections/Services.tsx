"use client";

import { motion } from "framer-motion";
import {
  ArrowRight, BellRing, Bot, Check, ClipboardList, Cloud, CreditCard, Database, Download, FileText, Globe, LayoutDashboard,
  Mail, Network, Plug, Search, ShieldCheck, ShoppingBag, Smartphone, Workflow,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TechLogo from "@/components/ui/TechLogo";
import { openCase } from "@/components/ui/CaseDialog";
import { projects } from "@/data/projects";
import { useLang } from "@/lib/i18n";
import { cvFiles } from "@/lib/site";
import { tx, type Translate } from "@/lib/lang";

const panel = "rounded-xl border border-gray-200 bg-white shadow-sm dark:border-white/10 dark:bg-gray-900";
const label = "text-sm font-semibold text-gray-900 dark:text-white";

/** Capas de una aplicación, con una señal que las recorre. */
function StackVisual({ t }: { t: Translate }) {
  const layers = [
    { name: t("Interfaz", "Interface"), tech: ["React", "Astro"] },
    { name: t("Servidor y APIs", "Server and APIs"), tech: ["Node.js"] },
    { name: t("Base de datos", "Database"), tech: ["PostgreSQL", "Supabase"] },
  ];
  return (
    <div className="relative w-full max-w-md space-y-3">
      <span className="absolute bottom-6 left-[1.7rem] top-6 w-0.5 bg-indigo-200 dark:bg-indigo-900" />
      <motion.span
        className="absolute left-[1.45rem] z-10 h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_12px_3px_rgb(99_102_241/0.6)]"
        animate={{ top: ["12%", "82%", "12%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      />
      {layers.map((l, i) => (
        <motion.div
          key={i}
          className={`${panel} ml-14 flex items-center justify-between gap-3 px-4 py-3`}
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.55 }}
        >
          <span className={label}>{l.name}</span>
          <span className="flex gap-2">
            {l.tech.map((n) => (
              <TechLogo key={n} name={n} className="h-5 w-5 text-gray-900 dark:text-white" />
            ))}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

/** Pasos que se completan solos, uno tras otro. */
function FlowVisual({ t }: { t: Translate }) {
  const steps = [
    { icon: ClipboardList, name: t("Llega una solicitud", "A request arrives") },
    { icon: FileText, name: t("Se arma el documento", "The document is built") },
    { icon: BellRing, name: t("Se avisa al equipo", "The team is notified") },
  ];
  return (
    <div className="w-full max-w-xs space-y-3">
      {steps.map(({ icon: Icon, name }, i) => (
        <div key={i} className={`${panel} flex items-center gap-3 px-4 py-3`}>
          <Icon size={18} className="shrink-0 text-purple-600 dark:text-purple-400" />
          <span className={`${label} flex-1`}>{name}</span>
          <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700">
            <motion.span
              className="absolute inset-0 flex items-center justify-center rounded-full bg-emerald-600 text-white"
              animate={{ scale: [0, 0, 1, 1, 0] }}
              transition={{ duration: 5, repeat: Infinity, times: [0, 0.12 + i * 0.2, 0.18 + i * 0.2, 0.92, 1] }}
            >
              <Check size={13} strokeWidth={3} />
            </motion.span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Tarjeta de pago y su confirmación. */
function PaymentVisual({ t }: { t: Translate }) {
  return (
    <div className="relative w-full max-w-[17rem] pb-9">
      <motion.div
        className="relative aspect-[1.7] overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 p-5 text-white shadow-xl shadow-emerald-900/25"
        animate={{ rotate: [-3, -1, -3], y: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-start justify-between">
          <span className="h-7 w-10 rounded-md bg-amber-200/90" />
          <CreditCard size={22} />
        </div>
        <p className="mt-7 font-mono text-sm tracking-[0.2em]">•••• •••• ••••</p>
        <motion.span
          className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/20"
          animate={{ x: ["0%", "650%"] }}
          transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
        />
      </motion.div>
      <div className={`${panel} absolute bottom-0 right-0 flex items-center gap-2 px-3.5 py-2.5 shadow-lg`}>
        <ShieldCheck size={18} className="text-emerald-600 dark:text-emerald-400" />
        <span className={label}>{t("Pago confirmado", "Payment confirmed")}</span>
      </div>
    </div>
  );
}

/** Capturas reales de tiendas entregadas, debajo de una búsqueda. */
function StoreVisual({ t }: { t: Translate }) {
  const stores = ["valenne", "marie", "new-project"].map((id) => projects.find((p) => p.id === id)!);
  return (
    <div className="w-full max-w-lg">
      <div className={`${panel} mx-auto flex max-w-xs items-center gap-2.5 rounded-full px-4 py-2.5`}>
        <Search size={16} className="text-orange-600 dark:text-orange-400" />
        <span className="text-sm text-gray-600 dark:text-gray-300">{t("tienda en línea", "online store")}</span>
        <motion.span className="h-4 w-0.5 bg-orange-500" animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1.1, repeat: Infinity }} />
      </div>
      <div className="mt-5 flex items-end justify-center">
        {stores.map((p, i) => (
          <motion.div
            key={p.id}
            className={`relative overflow-hidden rounded-xl border border-gray-200 bg-cover bg-top shadow-lg dark:border-white/10 ${
              i === 1 ? "z-10 aspect-[4/3] w-[44%]" : "aspect-[4/3] w-[36%] first:-mr-6 last:-ml-6"
            }`}
            style={{ backgroundImage: `url(${p.image})` }}
            animate={{ y: [0, i === 1 ? -7 : -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          />
        ))}
      </div>
    </div>
  );
}

const services = [
  {
    icon: Globe,
    visual: StackVisual,
    title: tx("Desarrollo full stack", "Full stack development"),
    text: tx(
      "Construyo aplicaciones de principio a fin: requerimientos, interfaz, backend, base de datos y despliegue.",
      "I build applications end to end: requirements, interface, backend, database and deployment."
    ),
    example: "notaria-sistema",
    span: "lg:col-span-3",
    color: "from-indigo-500 to-blue-500",
    stage: "from-indigo-300 to-sky-100 dark:from-indigo-800 dark:to-slate-900",
    glow: "hover:shadow-indigo-500/20",
  },
  {
    icon: Workflow,
    visual: FlowVisual,
    title: tx("Automatización de procesos", "Process automation"),
    text: tx(
      "Identifico tareas manuales y repetitivas y las convierto en flujos automáticos que ahorran tiempo.",
      "I find manual, repetitive tasks and turn them into automatic workflows that save time."
    ),
    example: "padrinos",
    span: "lg:col-span-2",
    color: "from-purple-500 to-fuchsia-500",
    stage: "from-purple-300 to-fuchsia-100 dark:from-purple-800 dark:to-slate-900",
    glow: "hover:shadow-purple-500/20",
  },
  {
    icon: CreditCard,
    visual: PaymentVisual,
    title: tx("Integración de pagos", "Payment integration"),
    text: tx(
      "Integro Stripe y pasarelas de pago en sistemas reales que ya operan con clientes.",
      "I integrate Stripe and payment gateways into real systems already serving customers."
    ),
    example: "gestion-tienda",
    span: "lg:col-span-2",
    color: "from-emerald-500 to-teal-500",
    stage: "from-emerald-300 to-teal-100 dark:from-emerald-800 dark:to-slate-900",
    glow: "hover:shadow-emerald-500/20",
  },
  {
    icon: ShoppingBag,
    visual: StoreVisual,
    title: "E-commerce & SEO",
    text: tx(
      "Tiendas en Shopify, trabajo con Odoo, SEO técnico y catálogos fáciles de encontrar.",
      "Shopify stores, work with Odoo, technical SEO and catalogs that are easy to find."
    ),
    example: "marie",
    span: "lg:col-span-3",
    color: "from-orange-500 to-rose-500",
    stage: "from-orange-300 to-rose-100 dark:from-orange-800 dark:to-slate-900",
    glow: "hover:shadow-orange-500/20",
  },
];

const more = [
  { icon: LayoutDashboard, color: "from-indigo-500 to-violet-500", title: tx("Sistemas a la medida", "Custom business systems"), text: tx("Paneles con roles, reportes, agenda y bitácora para la operación diaria.", "Dashboards with roles, reports, scheduling and change logs for daily work."), tags: ["Astro", "Supabase", "PDF"] },
  { icon: Plug, color: "from-cyan-500 to-blue-500", title: tx("Integraciones y APIs", "Integrations & APIs"), text: tx("Conecto el sistema con las herramientas que el negocio ya usa.", "I connect the system to the tools the business already uses."), tags: ["Google Calendar", "WhatsApp", "REST"] },
  { icon: Mail, color: "from-emerald-500 to-green-500", title: tx("Correos automáticos", "Automated email"), text: tx("Confirmaciones, avisos y recordatorios que salen solos.", "Confirmations, alerts and reminders that send themselves."), tags: ["Brevo", "Resend", "Formspree"] },
  { icon: Database, color: "from-teal-500 to-cyan-500", title: tx("Datos bien protegidos", "Well-protected data"), text: tx("Modelo de datos, permisos por rol y respaldos desde el inicio.", "Data model, role-based access and backups from the start."), tags: ["PostgreSQL", "RLS", "MongoDB"] },
  { icon: Smartphone, color: "from-pink-500 to-rose-500", title: tx("Apps instalables", "Installable apps"), text: tx("La web se instala en el celular como app y se adapta a cualquier pantalla.", "The website installs on a phone like an app and fits any screen."), tags: ["PWA", tx("Accesibilidad", "Accessibility")] },
  { icon: Bot, color: "from-purple-500 to-fuchsia-500", title: tx("Asistentes y voz", "Assistants & voice"), text: tx("Chatbots que responden dudas al instante y lectura en voz alta.", "Chatbots that answer questions instantly, plus text to speech."), tags: ["Chatbots", "ElevenLabs"] },
  { icon: Cloud, color: "from-orange-500 to-amber-500", title: tx("Nube y despliegue", "Cloud & deployment"), text: tx("Publicación, dominios, DNS, servidores y mantenimiento.", "Publishing, domains, DNS, servers and maintenance."), tags: ["Vercel", "DNS", "VPS"] },
  { icon: Network, color: "from-slate-500 to-indigo-500", title: tx("Redes y seguridad", "Networks & security"), text: tx("Formación en redes, control de acceso y detección de intrusos.", "Training in networks, access control and intrusion detection."), tags: ["Cisco", "Linux", "ACL"] },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const card = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Services() {
  const { t } = useLang();

  return (
    <section id="servicios" aria-label={t("Qué puedo aportar", "What I bring")} className="bg-gray-50 px-4 py-24 dark:bg-gray-900/50 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("Qué puedo aportar", "What I bring")} subtitle={t("Del requerimiento a producción: interfaz, servidor, datos, integraciones y nube", "From requirements to production: interface, server, data, integrations and cloud")} />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-5 lg:gap-6"
        >
          {services.map(({ icon: Icon, visual: Visual, title, text, example, span, color, stage, glow }) => {
            const project = projects.find((p) => p.id === example)!;
            return (
              <SpotlightCard
                key={example}
                variants={card}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260 }}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800 ${glow} ${span}`}
              >
                {/* Ilustración: decorativa, el texto de abajo dice lo mismo */}
                <div aria-hidden="true" className={`service-stage relative flex min-h-56 sm:min-h-64 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br p-5 sm:p-6 lg:p-8 ${stage}`}>
                  <Visual t={t} />
                </div>

                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                    >
                      <Icon size={21} />
                    </span>
                    <h3 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">{t(title)}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-gray-600 dark:text-gray-400">{t(text)}</p>
                  <button
                    type="button"
                    onClick={() => openCase(example)}
                    aria-haspopup="dialog"
                    className="relative z-20 mt-4 inline-flex items-center gap-1.5 rounded text-left text-sm font-semibold text-indigo-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400"
                  >
                    {t("Lo hice en:", "See it in:")} {t(project.title)}
                    <ArrowRight size={15} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        >
          {more.map(({ icon: Icon, color, title, text, tags }, i) => (
            <motion.li
              key={i}
              variants={card}
              whileHover={{ y: -5 }}
              className="group relative flex gap-4 overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 sm:flex-col sm:gap-0 sm:p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r transition-transform duration-500 group-hover:scale-x-100 ${color}`} />
              <span
                aria-hidden="true"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${color}`}
              >
                <Icon size={21} />
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <h3 className="font-bold sm:mt-4 tracking-tight text-gray-900 dark:text-white">{t(title)}</h3>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t(text)}</p>
              <p className="mt-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 sm:mt-4">{tags.map((x) => t(x)).join(" · ")}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        <div className="relative mt-6 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 p-7 text-white shadow-xl shadow-indigo-900/20 sm:p-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("Un solo desarrollador para todo el recorrido", "One developer for the whole journey")}</p>
            <p className="mt-2 max-w-xl text-white/90">
              {t("Hablo con el cliente, diseño, programo, publico y doy mantenimiento. Eso mismo puedo sumar a tu equipo.", "I talk to the client, design, code, publish and maintain. I can bring that same range to your team.")}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-indigo-700 transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-purple-600">
              {t("Hablemos", "Let's talk")}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={t(...cvFiles)} download className="inline-flex items-center gap-2 rounded-lg border-2 border-white/70 px-5 py-3 font-semibold transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <Download size={17} aria-hidden="true" />
              {t("Descargar CV", "Download résumé")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

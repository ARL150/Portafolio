"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, BellRing, Bot, Check, ClipboardList, Cloud, CreditCard, Database, FileText, LayoutDashboard,
  Mail, Network, Plug, Search, ShieldCheck, Smartphone,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import TechLogo from "@/components/ui/TechLogo";
import { openCase } from "@/components/ui/CaseDialog";
import { projects } from "@/data/projects";
import { useLang } from "@/lib/i18n";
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
        className="absolute left-[1.45rem] z-10 h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_12px_3px_rgb(59_130_246/0.6)]"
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
          <Icon size={18} className="shrink-0 text-amber-600 dark:text-amber-400" />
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
    visual: StackVisual,
    title: tx("Desarrollo full stack", "Full stack development"),
    text: tx(
      "Construyo aplicaciones de principio a fin: requerimientos, interfaz, backend, base de datos y despliegue.",
      "I build applications end to end: requirements, interface, backend, database and deployment."
    ),
    example: "notaria-sistema",
    stage: "from-indigo-300 to-sky-100 dark:from-indigo-800 dark:to-slate-900",
  },
  {
    visual: FlowVisual,
    title: tx("Automatización de procesos", "Process automation"),
    text: tx(
      "Identifico tareas manuales y repetitivas y las convierto en flujos automáticos que ahorran tiempo.",
      "I find manual, repetitive tasks and turn them into automatic workflows that save time."
    ),
    example: "padrinos",
    stage: "from-amber-200 to-orange-50 dark:from-amber-900 dark:to-slate-900",
  },
  {
    visual: PaymentVisual,
    title: tx("Integración de pagos", "Payment integration"),
    text: tx(
      "Integro Stripe y pasarelas de pago en sistemas reales que ya operan con clientes.",
      "I integrate Stripe and payment gateways into real systems already serving customers."
    ),
    example: "gestion-tienda",
    stage: "from-emerald-300 to-teal-100 dark:from-emerald-800 dark:to-slate-900",
  },
  {
    visual: StoreVisual,
    title: "E-commerce & SEO",
    text: tx(
      "Tiendas en Shopify, trabajo con Odoo, SEO técnico y catálogos fáciles de encontrar.",
      "Shopify stores, work with Odoo, technical SEO and catalogs that are easy to find."
    ),
    example: "marie",
    stage: "from-orange-300 to-rose-100 dark:from-orange-800 dark:to-slate-900",
  },
];

const more = [
  { icon: LayoutDashboard, color: "from-indigo-500 to-indigo-600", title: tx("Sistemas a la medida", "Custom business systems"), text: tx("Paneles con roles, reportes, agenda y bitácora para la operación diaria.", "Dashboards with roles, reports, scheduling and change logs for daily work.") },
  { icon: Plug, color: "from-cyan-500 to-blue-500", title: tx("Integraciones y APIs", "Integrations & APIs"), text: tx("Conecto el sistema con las herramientas que el negocio ya usa.", "I connect the system to the tools the business already uses.") },
  { icon: Mail, color: "from-emerald-500 to-green-500", title: tx("Correos automáticos", "Automated email"), text: tx("Confirmaciones, avisos y recordatorios que salen solos.", "Confirmations, alerts and reminders that send themselves.") },
  { icon: Database, color: "from-teal-500 to-cyan-500", title: tx("Datos bien protegidos", "Well-protected data"), text: tx("Modelo de datos, permisos por rol y respaldos desde el inicio.", "Data model, role-based access and backups from the start.") },
  { icon: Smartphone, color: "from-rose-500 to-red-500", title: tx("Apps instalables", "Installable apps"), text: tx("La web se instala en el celular como app y se adapta a cualquier pantalla.", "The website installs on a phone like an app and fits any screen.") },
  { icon: Bot, color: "from-lime-600 to-green-600", title: tx("Asistentes y voz", "Assistants & voice"), text: tx("Chatbots que responden dudas al instante y lectura en voz alta.", "Chatbots that answer questions instantly, plus text to speech.") },
  { icon: Cloud, color: "from-orange-500 to-amber-500", title: tx("Nube y despliegue", "Cloud & deployment"), text: tx("Publicación, dominios, DNS, servidores y mantenimiento.", "Publishing, domains, DNS, servers and maintenance.") },
  { icon: Network, color: "from-slate-500 to-indigo-500", title: tx("Redes y seguridad", "Networks & security"), text: tx("Formación en redes, control de acceso y detección de intrusos.", "Training in networks, access control and intrusion detection.") },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

/** Una sola ilustración grande y una lista: al elegir un punto, la ilustración cambia. */
export default function Services() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const { visual: Visual, stage } = services[active];

  return (
    <section id="servicios" aria-label={t("Qué puedo aportar", "What I bring")} className="bg-gray-50 px-4 py-12 sm:py-24 dark:bg-gray-900/50 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("Qué puedo aportar", "What I bring")} subtitle={t("Del requerimiento a producción", "From requirements to production")} />

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16">
          {/* Ilustración: decorativa, el texto de la lista dice lo mismo */}
          <div aria-hidden="true" className={`service-stage relative flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br p-5 transition-colors duration-500 sm:h-96 sm:p-10 lg:order-2 lg:h-[27rem] ${stage}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.3, ease }}
                className="flex w-full justify-center lg:[zoom:1.15]"
              >
                <Visual t={t} />
              </motion.div>
            </AnimatePresence>
          </div>

          <ul>
            {services.map(({ title, text, example }, i) => {
              const on = active === i;
              const project = projects.find((p) => p.id === example)!;
              return (
                <li key={example} className={`border-l-2 pl-5 transition-colors duration-300 sm:pl-7 ${on ? "border-indigo-600 dark:border-indigo-400" : "border-gray-200 dark:border-gray-700"}`}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`aporte-${example}`}
                      onClick={() => setActive(i)}
                      className={`w-full rounded py-3 text-left text-xl font-extrabold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:py-4 sm:text-3xl ${
                        on ? "text-gray-900 dark:text-white" : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      }`}
                    >
                      {t(title)}
                    </button>
                  </h3>
                  <motion.div
                    id={`aporte-${example}`}
                    initial={false}
                    animate={on ? { height: "auto", opacity: 1, visibility: "visible" } : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }}
                    transition={{ duration: 0.35, ease }}
                    className="overflow-hidden"
                  >
                    <p className="leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">{t(text)}</p>
                    <button
                      type="button"
                      onClick={() => openCase(example)}
                      aria-haspopup="dialog"
                      className="group mb-4 mt-3 inline-flex items-center gap-1.5 rounded text-left text-sm font-semibold text-indigo-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 dark:text-indigo-400"
                    >
                      {t("Lo hice en:", "See it in:")} {t(project.title)}
                      <ArrowRight size={15} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
                    </button>
                  </motion.div>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Lo demás, sin cuadros: ícono, nombre y una línea */}
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 sm:mt-20 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-4">
          {more.map(({ icon: Icon, color, title, text }, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06, ease }}
              className="group flex items-center gap-3 sm:block"
            >
              <span aria-hidden="true" className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-11 sm:w-11 ${color}`}>
                <Icon size={20} />
              </span>
              <h3 className="text-sm font-bold leading-tight tracking-tight text-gray-900 dark:text-white sm:mt-4 sm:text-lg">{t(title)}</h3>
              <p className="mt-1.5 hidden leading-relaxed text-gray-600 dark:text-gray-400 sm:block">{t(text)}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

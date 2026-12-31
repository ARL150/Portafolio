"use client";

import { motion } from "framer-motion";
import { ArrowRight, BellRing, Check, ClipboardList, CreditCard, FileText, Globe, Search, ShieldCheck, ShoppingBag, Workflow } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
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
    stage: "from-indigo-100 to-blue-50 dark:from-indigo-950 dark:to-gray-900",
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
    stage: "from-purple-100 to-fuchsia-50 dark:from-purple-950 dark:to-gray-900",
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
    stage: "from-emerald-100 to-teal-50 dark:from-emerald-950 dark:to-gray-900",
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
    stage: "from-orange-100 to-rose-50 dark:from-orange-950 dark:to-gray-900",
    glow: "hover:shadow-orange-500/20",
  },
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
        <SectionTitle title={t("Qué puedo aportar", "What I bring")} subtitle={t("Lo que sumo a un equipo desde el primer día", "What I add to a team from day one")} />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 lg:grid-cols-5"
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
                <div aria-hidden="true" className={`flex min-h-64 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br p-6 sm:p-8 ${stage}`}>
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
      </div>
    </section>
  );
}

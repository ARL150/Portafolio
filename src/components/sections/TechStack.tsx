"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Accessibility, BellRing, Bot, Boxes, Braces, ChartLine, ChartSpline, Clock, Cloud, CloudUpload, Code2, Cog, Cpu, CreditCard, Database, Droplet, FileText,
  GitBranch, Globe, HardDrive, KeyRound, LayoutDashboard, LockKeyhole, Megaphone, Monitor, MonitorSmartphone, Package, Plug, RefreshCw, Search, Server, ServerCog,
  ShieldCheck, ShoppingBag, Table2, Tags, Variable, Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import TechLogo from "@/components/ui/TechLogo";
import { levels, technicalSkills, type SkillIcon } from "@/data/skills";
import { allTech } from "@/data/tech";
import { useLang } from "@/lib/i18n";

const icons: Record<SkillIcon, typeof Code2> = {
  code: Code2, plug: Plug, monitor: Monitor, server: Server, database: Database,
  cloud: Cloud, devops: GitBranch, shop: ShoppingBag, seo: Megaphone, tools: Wrench,
};

const daily = ["React", "Next.js", "Astro", "TypeScript", "JavaScript", "Tailwind CSS", "Node.js", "Supabase", "PostgreSQL", "Vercel", "Git", "GitHub"];
const colors = new Map(allTech.map((x) => [x.name, x.color]));

/** Nombres (en español) cuyo logo se llama distinto */
const alias: Record<string, string> = {
  "Express.js": "Express", "AWS (AWS Academy)": "AWS", "GitHub Actions (CI/CD)": "GitHub Actions", "Google Calendar API": "Google Calendar",
  "Google Search Console": "Search Console", "Cisco Packet Tracer": "Cisco", "Firebase Hosting": "Firebase", "Vercel Blob": "Vercel", "Vercel Analytics": "Vercel",
  "Apps instalables (PWA)": "PWA", "React Native": "React", "HTTPS y Let's Encrypt": "Let's Encrypt", "PageSpeed Insights": "PageSpeed", "Meta Business Suite": "Meta Ads",
  "Microsoft SQL Server": "SQL Server", "Visual Studio Code": "VS Code", "Pruebas con pytest y Vitest": "pytest",
};

/** Lo que no es una marca (o no tiene logo libre) lleva un ícono con su color */
const concepts: Record<string, [LucideIcon, string]> = {
  "SQL": [Database, "text-sky-600 dark:text-sky-400"],
  "Ensamblador": [Cpu, "text-amber-600 dark:text-amber-400"],
  "Diseño responsivo": [MonitorSmartphone, "text-sky-600 dark:text-sky-400"],
  "Accesibilidad web": [Accessibility, "text-emerald-600 dark:text-emerald-400"],
  "Recharts": [ChartLine, "text-cyan-600 dark:text-cyan-400"],
  "REST APIs": [Braces, "text-indigo-600 dark:text-indigo-400"],
  "Integración de APIs": [Plug, "text-cyan-600 dark:text-cyan-400"],
  "Autenticación": [KeyRound, "text-amber-600 dark:text-amber-400"],
  "OAuth 2.0": [LockKeyhole, "text-emerald-600 dark:text-emerald-400"],
  "Tareas programadas (cron)": [Clock, "text-orange-600 dark:text-orange-400"],
  "Desarrollo del lado del servidor": [Server, "text-sky-600 dark:text-sky-400"],
  "Generación de PDF y Word": [FileText, "text-red-600 dark:text-red-400"],
  "Diseño de bases de datos": [Table2, "text-emerald-600 dark:text-emerald-400"],
  "Modelado de datos": [Workflow, "text-teal-600 dark:text-teal-400"],
  "Permisos por rol (RLS)": [ShieldCheck, "text-indigo-600 dark:text-indigo-400"],
  "Bases de datos en tiempo real": [Zap, "text-amber-600 dark:text-amber-400"],
  "Despliegue en la nube": [CloudUpload, "text-sky-600 dark:text-sky-400"],
  "Dominios y DNS": [Globe, "text-cyan-600 dark:text-cyan-400"],
  "Servidores VPS": [HardDrive, "text-orange-600 dark:text-orange-400"],
  "Despliegue continuo": [RefreshCw, "text-emerald-600 dark:text-emerald-400"],
  "Variables de entorno": [Variable, "text-amber-600 dark:text-amber-400"],
  "Configuración de servidores": [ServerCog, "text-sky-600 dark:text-sky-400"],
  "Virtualización": [Boxes, "text-cyan-600 dark:text-cyan-400"],
  "Recordatorios automáticos": [BellRing, "text-orange-600 dark:text-orange-400"],
  "Chatbots": [Bot, "text-indigo-600 dark:text-indigo-400"],
  "Liquid": [Droplet, "text-green-600 dark:text-green-400"],
  "Pagos en línea": [CreditCard, "text-indigo-600 dark:text-indigo-400"],
  "Control de inventario": [Package, "text-amber-600 dark:text-amber-400"],
  "Automatización de procesos": [Cog, "text-emerald-600 dark:text-emerald-400"],
  "Sistemas administrativos": [LayoutDashboard, "text-sky-600 dark:text-sky-400"],
  "SEO técnico": [Search, "text-indigo-600 dark:text-indigo-400"],
  "Datos estructurados (Schema.org)": [Braces, "text-red-600 dark:text-red-400"],
  "Optimización de catálogos": [Tags, "text-emerald-600 dark:text-emerald-400"],
  "MATLAB": [ChartSpline, "text-orange-600 dark:text-orange-400"],
};

export default function TechStack() {
  const { t } = useLang();
  const [open, setOpen] = useState(0);

  return (
    <>
      <h3 className="mb-4 text-center text-sm font-semibold text-gray-600 dark:text-gray-400">{t("Lo que uso todos los días", "What I use every day")}</h3>
      <ul className="grid grid-cols-4 gap-2.5 sm:gap-4 lg:grid-cols-6">
        {daily.map((name, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.035 }}
            style={{ "--tech": colors.get(name) ?? "#3b82f6" } as React.CSSProperties}
            className="tech-card group flex flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white px-1 py-4 dark:border-gray-800 dark:bg-gray-900 sm:gap-3 sm:py-6"
          >
            <TechLogo name={name} className="h-8 w-8 text-gray-900 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 dark:text-white sm:h-10 sm:w-10" />
            <span className="text-center text-[11px] font-semibold leading-tight text-gray-800 dark:text-gray-200 sm:text-sm">{name}</span>
          </motion.li>
        ))}
      </ul>

      <h3 className="mb-4 mt-10 text-center text-sm font-semibold text-gray-600 dark:text-gray-400 sm:mt-14">{t("Y todo lo demás, por área", "And everything else, by area")}</h3>
      <div role="group" aria-label={t("Elegir área", "Choose an area")} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {technicalSkills.map((cat, i) => {
          const Icon = icons[cat.icon];
          return (
            <button
              key={cat.icon}
              type="button"
              aria-pressed={open === i}
              onClick={() => setOpen(i)}
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                open === i
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              <Icon size={15} aria-hidden="true" />
              {t(cat.category)}
            </button>
          );
        })}
      </div>

      {/* Todas las áreas están en la página; solo se muestra la elegida */}
      <div className="mt-5 sm:min-h-44">
        {technicalSkills.map((cat, i) => (
          <motion.ul
            key={cat.icon}
            hidden={open !== i}
            aria-label={t(cat.category)}
            initial={false}
            animate={open === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className={open === i ? "grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4" : ""}
          >
            {cat.skills.map((skill) => {
              const key = typeof skill.name === "string" ? skill.name : skill.name.es;
              const name = t(skill.name);
              const logo = alias[key] ?? key;
              const [Concept, tint] = concepts[key] ?? [Code2, "text-gray-500"];
              const level = levels.find((l) => l.id === skill.level)!;
              return (
                <li
                  key={key}
                  style={{ "--tech": colors.get(logo) ?? "#3b82f6" } as React.CSSProperties}
                  className="tech-card group flex items-center gap-2.5 rounded-2xl border border-gray-200 bg-white p-2.5 text-[13px] font-semibold leading-tight text-gray-800 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 sm:gap-3 sm:p-3 sm:text-sm"
                >
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 sm:h-11 sm:w-11">
                    {colors.has(logo) ? (
                      <TechLogo name={logo} className="h-5 w-5 text-gray-900 transition-transform duration-300 group-hover:scale-110 dark:text-white sm:h-6 sm:w-6" />
                    ) : (
                      <Concept className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6 ${tint}`} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1 break-words">{name}</span>
                  <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${level.dot}`} />
                  <span className="sr-only"> ({t(level.label)})</span>
                </li>
              );
            })}
          </motion.ul>
        ))}
      </div>

      <ul aria-hidden="true" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-gray-600 dark:text-gray-400">
        {levels.map((l) => (
          <li key={l.id} className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${l.dot}`} />{t(l.hint)}</li>
        ))}
      </ul>
    </>
  );
}

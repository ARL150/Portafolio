"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Accessibility, BellRing, Bot, Boxes, Braces, ChartLine, ChartSpline, Clock, Cloud, CloudUpload, Code2, Cog, Cpu, CreditCard, Database, Droplet, FileText,
  GitBranch, Globe, HardDrive, KeyRound, LayoutDashboard, LockKeyhole, Megaphone, Monitor, MonitorSmartphone, Package, Plug, RefreshCw, Search, Server, ServerCog,
  ShieldCheck, ShoppingBag, Table2, Tags, Variable, Workflow, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import TechLogo from "@/components/ui/TechLogo";
import { levels, technicalSkills, type SkillIcon } from "@/data/skills";
import { allTech } from "@/data/tech";
import RotateControls from "@/components/ui/RotateControls";
import { useLang } from "@/lib/i18n";
import { useRotate } from "@/lib/useRotate";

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

const MS = 5500;
const heading = "text-center text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl";

export default function TechStack() {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  // Solo rota en pantallas grandes, donde el panel no cambia de alto y no mueve la página
  const { index: open, select, hold, ...rotate } = useRotate(ref, technicalSkills.length, MS, "(min-width: 1024px)");

  return (
    <>
      <h3 className={`mb-5 sm:mb-8 ${heading}`}>{t("Lo que uso todos los días", "What I use every day")}</h3>
      <ul className="grid grid-cols-4 gap-2 sm:gap-4 lg:grid-cols-6">
        {daily.map((name, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.035 }}
            style={{ "--tech": colors.get(name) ?? "#3b82f6" } as React.CSSProperties}
            className="group relative flex flex-col items-center gap-2.5 overflow-hidden rounded-2xl bg-white px-1 py-4 dark:bg-gray-900 sm:gap-4 sm:rounded-3xl sm:py-8"
          >
            <span aria-hidden="true" className="stack-glow absolute inset-0 transition-opacity duration-300" style={{ animationDelay: `${i * 0.28}s` }} />
            <TechLogo name={name} className="relative h-9 w-9 text-gray-900 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-125 dark:text-white sm:h-14 sm:w-14" />
            <span className="relative text-center text-[11px] font-bold leading-tight text-gray-900 dark:text-white sm:text-base">{name}</span>
          </motion.li>
        ))}
      </ul>

      <h3 className={`mb-4 mt-12 sm:mb-8 sm:mt-24 ${heading}`}>{t("Y todo lo demás, por área", "And everything else, by area")}</h3>
      <div ref={ref} {...hold} className="lg:grid lg:grid-cols-[17rem_1fr] lg:gap-6">
        <div role="group" aria-label={t("Elegir área", "Choose an area")} className="scroll-fade -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:flex-col lg:flex-nowrap lg:justify-between lg:gap-0.5 lg:overflow-visible lg:pb-0">
          {technicalSkills.map((cat, i) => {
            const Icon = icons[cat.icon];
            const on = open === i;
            return (
              <button
                key={cat.icon}
                type="button"
                aria-pressed={on}
                onClick={() => select(i)}
                className={`relative inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 lg:gap-3 lg:rounded-2xl lg:px-3 lg:text-left ${
                  on
                    ? "bg-indigo-600 text-white lg:bg-white lg:text-gray-900 lg:shadow-md dark:lg:bg-gray-800 dark:lg:text-white"
                    : "bg-white text-gray-700 hover:text-gray-900 dark:bg-gray-800 dark:text-gray-300 dark:hover:text-white lg:bg-transparent dark:lg:bg-transparent"
                }`}
              >
                <Icon size={15} aria-hidden="true" className="lg:hidden" />
                <span aria-hidden="true" className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl lg:flex ${on ? `bg-gradient-to-br text-white ${cat.color}` : "bg-gray-200/70 dark:bg-gray-800"}`}>
                  <Icon size={17} />
                </span>
                {t(cat.category)}
              </button>
            );
          })}
        </div>

        {/* Todas las áreas están en la página y, en grande, ocupan la misma celda: el alto no cambia al rotar */}
        <div className="mt-4 lg:mt-0 lg:grid">
          {technicalSkills.map((cat, i) => {
            const Icon = icons[cat.icon];
            const on = open === i;
            return (
              <div
                key={cat.icon}
                className={`relative overflow-hidden rounded-3xl bg-white p-4 dark:bg-gray-900 sm:p-7 lg:col-start-1 lg:row-start-1 lg:transition-opacity lg:duration-500 ${on ? "" : "hidden lg:invisible lg:block lg:opacity-0"}`}
              >
                <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br opacity-10 dark:opacity-20 ${cat.color}`} />
                <Icon aria-hidden="true" strokeWidth={0.75} className="absolute -bottom-12 -right-10 h-64 w-64 text-gray-900/5 dark:text-white/5" />
                <div className="relative mb-5 hidden items-center gap-4 lg:flex">
                  <span aria-hidden="true" className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${cat.color}`}><Icon size={27} /></span>
                  <h4 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">{t(cat.category)}</h4>
                </div>
                <ul aria-label={t(cat.category)} className="relative grid grid-cols-2 gap-x-3 gap-y-3.5 sm:grid-cols-3 sm:gap-y-5">
                  {cat.skills.map((skill, n) => {
                    const key = typeof skill.name === "string" ? skill.name : skill.name.es;
                    const logo = alias[key] ?? key;
                    const [Concept, tint] = concepts[key] ?? [Code2, "text-gray-500"];
                    const level = levels.find((l) => l.id === skill.level)!;
                    return (
                      <motion.li
                        key={key}
                        initial={false}
                        animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                        transition={{ duration: 0.35, delay: on ? n * 0.03 : 0 }}
                        style={{ "--tech": colors.get(logo) ?? "#3b82f6" } as React.CSSProperties}
                        className="group flex min-w-0 items-center gap-2.5 text-[13px] font-semibold leading-tight text-gray-900 dark:text-gray-100 sm:gap-3 sm:text-[15px]"
                      >
                        <span aria-hidden="true" className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-gray-200 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-gray-800 dark:ring-white/10 sm:h-12 sm:w-12">
                          {colors.has(logo)
                            ? <TechLogo name={logo} className="h-5 w-5 text-gray-900 dark:text-white sm:h-7 sm:w-7" />
                            : <Concept className={`h-5 w-5 sm:h-6 sm:w-6 ${tint}`} />}
                          <span className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-gray-900 ${level.dot}`} />
                        </span>
                        <span className="min-w-0 break-words">{t(skill.name)}</span>
                        <span className="sr-only"> ({t(level.label)})</span>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {!rotate.reduced && <RotateControls count={technicalSkills.length} index={open} running={rotate.running} playing={rotate.playing} ms={MS} onToggle={rotate.toggle} className="mt-7 hidden lg:flex" />}

      <ul aria-hidden="true" className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-gray-600 dark:text-gray-400 sm:text-sm">
        {levels.map((l) => (
          <li key={l.id} className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${l.dot}`} />{t(l.hint)}</li>
        ))}
      </ul>
    </>
  );
}

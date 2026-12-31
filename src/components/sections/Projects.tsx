"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, ExternalLink, Briefcase } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import RailHint from "@/components/ui/RailHint";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";
import SpotlightCard from "@/components/ui/SpotlightCard";
import CaseDialog, { openCase } from "@/components/ui/CaseDialog";
import { tx, type Text } from "@/lib/lang";
import { projects, type ProjectCategory } from "@/data/projects";
import { useLang } from "@/lib/i18n";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.13 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const filters: { id: ProjectCategory | "todos"; label: Text }[] = [
  { id: "todos", label: tx("Todos", "All") },
  { id: "tienda", label: tx("Tiendas en línea", "Online stores") },
  { id: "web", label: tx("Sitios y sistemas", "Sites and systems") },
  { id: "propio", label: tx("Propios y académicos", "Own and academic") },
];

export default function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState<ProjectCategory | "todos">("todos");
  const [all, setAll] = useState(false);
  const matching = projects.filter((p) => filter === "todos" || p.category === filter);

  return (
    <section id="proyectos" aria-label={t("Proyectos", "Projects")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Proyectos", "Projects")}
          subtitle={t("Sistemas empresariales y tiendas en producción para clientes reales, más proyectos académicos", "Business systems and stores in production for real clients, plus academic projects")}
        />

        <div className="scroll-fade -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:mb-10 sm:flex-wrap sm:justify-center sm:px-0" role="group" aria-label={t("Filtrar proyectos", "Filter projects")}>
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950 ${
                filter === f.id
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {t(f.label)}
            </button>
          ))}
        </div>

        <motion.div
          key={`${filter}-${all}`}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          id="rail-proyectos"
          className="rail relative grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {matching.map((project, i) => (
            <SpotlightCard
              key={project.id}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.015 }}
              transition={{ type: "spring", stiffness: 280 }}
              className={`group flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800 overflow-hidden ${i >= 6 && !all ? "sm:hidden" : ""}`}
              aria-label={`${t("Proyecto", "Project")}: ${t(project.title)}`}
            >
              {/* Preview */}
              {project.image ? (
                <div className="relative border-b border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-gray-900">
                  {/* Barra de navegador */}
                  <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                    {project.demo && (
                      <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-[11px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                        {project.demo.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      </span>
                    )}
                  </div>
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${t("Captura de", "Screenshot of")} ${t(project.title)}`}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  {project.isNew && (
                    <span className="absolute left-3 top-11 rounded-full bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
                      {t("Nuevo", "New")}
                    </span>
                  )}
                  {project.status && (
                    <span
                      className={`absolute right-3 top-11 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm backdrop-blur ${
                        project.status === "live"
                          ? "bg-emerald-50/95 text-emerald-700 dark:bg-emerald-950/90 dark:text-emerald-300"
                          : "bg-amber-50/95 text-amber-700 dark:bg-amber-950/90 dark:text-amber-300"
                      }`}
                    >
                      <span className="relative flex h-2 w-2" aria-hidden="true">
                        {project.status === "live" && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        )}
                        <span
                          className={`relative inline-flex h-2 w-2 rounded-full ${
                            project.status === "live" ? "bg-emerald-500" : "bg-amber-500"
                          }`}
                        />
                      </span>
                      {project.status === "live" ? t("En producción", "Live") : t("Próximo lanzamiento", "Coming soon")}
                    </span>
                  )}
                </div>
              ) : (
                <div className="relative flex aspect-[16/11] items-end overflow-hidden bg-gray-950 p-6" aria-hidden="true">
                  <div className="hero-grid absolute inset-0" />
                  <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-indigo-600/50 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                  <p className="relative text-3xl font-extrabold leading-tight text-white">
                    {project.stack.slice(0, 3).join(" + ")}
                  </p>
                </div>
              )}

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {t(project.title)}
                </h3>
                {project.client ? (
                  <p className="mb-2 mt-0.5 flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    <Briefcase size={12} aria-hidden="true" />
                    {t(project.client)}
                  </p>
                ) : (
                  <div className="mb-2" />
                )}
                {project.enterprise && (
                  <p className="mb-3 w-fit rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    {t("Sistema empresarial", "Business system")}
                  </p>
                )}
                <p className="mb-4 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {t(project.description)}
                </p>

                {/* Stack */}
                <div
                  className="mb-4 flex flex-wrap gap-1.5"
                  role="list"
                  aria-label={`${t("Tecnologías usadas en", "Technologies used in")} ${t(project.title)}`}
                >
                  {project.stack.map((tech) => (
                    <span key={tech} role="listitem">
                      <Badge>{tech}</Badge>
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <button
                    type="button"
                    onClick={() => openCase(project.id)}
                    aria-haspopup="dialog"
                    aria-label={`${t("Ver caso completo de", "View full case for")} ${t(project.title)}`}
                    className="rounded text-sm font-semibold text-indigo-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400"
                  >
                    {t("Ver caso completo", "View full case")}
                  </button>
                  {project.github && (
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("Código en GitHub de", "GitHub code for")} ${t(project.title)}`}
                      whileHover={{ x: 3 }}
                      className="flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded dark:text-gray-400 dark:hover:text-indigo-400"
                    >
                      <GitHubIcon size={15} />
                      {t("Código", "Code")}
                    </motion.a>
                  )}
                  {project.demo && (
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("Visitar sitio de", "Visit site of")} ${t(project.title)}`}
                      whileHover={{ x: 3 }}
                      className="flex items-center gap-1.5 text-sm text-gray-500 transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded dark:text-gray-400 dark:hover:text-indigo-400"
                    >
                      <ExternalLink size={15} />
                      {t("Visitar sitio", "Visit site")}
                    </motion.a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </motion.div>
        <RailHint key={`rail-${filter}-${all}`} railId="rail-proyectos" />

        {!all && matching.length > 6 && (
          <div className="mt-10 hidden text-center sm:block">
            <button
              type="button"
              onClick={() => setAll(true)}
              className="inline-flex items-center gap-2 rounded-lg border-2 border-indigo-600 px-6 py-3 font-semibold text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:border-indigo-400 dark:text-indigo-300 dark:hover:text-white dark:focus-visible:ring-offset-gray-950"
            >
              {t(`Ver los ${matching.length} proyectos`, `See all ${matching.length} projects`)}
              <ChevronDown size={18} aria-hidden="true" />
            </button>
          </div>
        )}

        {projects.map((project) => (
          <CaseDialog key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

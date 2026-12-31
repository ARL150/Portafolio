"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck, BookOpen, Brain, Cloud, Code2, Compass, Database, GitBranch, Globe, Layers,
  Megaphone, MessageSquare, Monitor, Plug, Puzzle, Server, ShoppingBag, Wrench,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { languageScale, languages, levels, moreSoftSkills, softSkills, technicalSkills, type Level, type SkillIcon, type SoftSkill } from "@/data/skills";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const techIcons: Record<SkillIcon, React.ReactNode> = {
  code: <Code2 size={20} />,
  plug: <Plug size={20} />,
  monitor: <Monitor size={20} />,
  server: <Server size={20} />,
  database: <Database size={20} />,
  cloud: <Cloud size={20} />,
  devops: <GitBranch size={20} />,
  shop: <ShoppingBag size={20} />,
  seo: <Megaphone size={20} />,
  tools: <Wrench size={20} />,
};

const softIcons: Record<SoftSkill["icon"], React.ReactNode> = {
  chat: <MessageSquare size={20} />,
  compass: <Compass size={20} />,
  puzzle: <Puzzle size={20} />,
  layers: <Layers size={20} />,
  globe: <Globe size={20} />,
  book: <BookOpen size={20} />,
};

const dots = Object.fromEntries(levels.map((l) => [l.id, l.dot])) as Record<Level, string>;

const tabs = [
  { id: "tecnicas", label: tx("Técnicas", "Technical"), icon: <Code2 size={15} /> },
  { id: "blandas",  label: tx("Blandas", "Soft"),  icon: <Brain size={15} /> },
  { id: "idiomas",  label: tx("Idiomas", "Languages"),  icon: <Globe size={15} /> },
] as const;

type TabId = typeof tabs[number]["id"];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Skills() {
  const { t } = useLang();
  const [activeTab, setActiveTab] = useState<TabId>("tecnicas");
  const [level, setLevel] = useState<Level | null>(null);

  return (
    <section id="habilidades" aria-label={t("Habilidades", "Skills")} className="bg-gray-50 px-6 py-24 dark:bg-gray-900/50">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          title={t("Habilidades", "Skills")}
          subtitle={t("Tecnologías clasificadas según mi experiencia real", "Technologies grouped by my actual experience")}
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t("Categorías de habilidades", "Skill categories")}
          className="mb-10 flex justify-center gap-2"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls={`tabpanel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 rounded-full px-2.5 py-2 text-sm min-[360px]:px-3.5 min-[420px]:px-5 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${
                activeTab === tab.id
                  ? "text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
              }`}
            >
              {activeTab === tab.id && (
                <motion.span
                  layoutId="skills-tab-pill"
                  aria-hidden="true"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-indigo-600 shadow-md shadow-indigo-200 dark:shadow-indigo-900/30"
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {tab.icon}
                {t(tab.label)}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Tab: Técnicas */}
          {activeTab === "tecnicas" && (
            <motion.div
              key="tecnicas"
              id="tabpanel-tecnicas"
              role="tabpanel"
              aria-label={t("Habilidades técnicas", "Technical skills")}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {/* Niveles: explican los colores y resaltan cada grupo */}
              <div role="group" aria-label={t("Resaltar por nivel", "Highlight by level")} className="mb-8 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {levels.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={level === l.id}
                    onClick={() => setLevel(level === l.id ? null : l.id)}
                    className={`rounded-xl border px-3 py-3 text-left sm:px-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      level === l.id
                        ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950"
                        : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                      <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${l.dot}`} />
                      {t(l.label)}
                    </span>
                    <span className="mt-0.5 block text-xs text-gray-600 dark:text-gray-400">{t(l.hint)}</span>
                  </button>
                ))}
              </div>
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-5 sm:grid-cols-2"
              >
                {technicalSkills.map((cat, i) => (
                  <SpotlightCard
                    key={i}
                    variants={cardVariant}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 260 }}
                    className={`group rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800 ${
                      i === technicalSkills.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <span
                        className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br p-2.5 text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${cat.color}`}
                        aria-hidden="true"
                      >
                        {techIcons[cat.icon]}
                      </span>
                      <h3 className="font-semibold text-gray-800 dark:text-white">{t(cat.category)}</h3>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {cat.skills.map((skill, j) => (
                        <li
                          key={j}
                          className={`inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-800 transition-opacity duration-300 dark:bg-gray-700 dark:text-gray-100 ${
                            level && skill.level !== level ? "opacity-25" : ""
                          }`}
                        >
                          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${dots[skill.level]}`} />
                          {t(skill.name)}
                          <span className="sr-only"> ({t(levels.find((l) => l.id === skill.level)!.label)})</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* Tab: Blandas */}
          {activeTab === "blandas" && (
            <motion.div
              key="blandas"
              id="tabpanel-blandas"
              role="tabpanel"
              aria-label={t("Habilidades blandas", "Soft skills")}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {softSkills.map((skill, i) => (
                  <SpotlightCard
                    key={i}
                    variants={cardVariant}
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 260 }}
                    className="group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
                  >
                    <span
                      className={`mb-4 inline-flex w-fit rounded-xl bg-gradient-to-br p-3 text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${skill.color}`}
                      aria-hidden="true"
                    >
                      {softIcons[skill.icon]}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">{t(skill.title)}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">{t(skill.text)}</p>
                    <p className="mt-5 flex items-start gap-2 border-t border-gray-200 pt-4 text-sm font-semibold text-gray-800 dark:border-gray-700 dark:text-gray-100">
                      <BadgeCheck size={17} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      {t(skill.proof)}
                    </p>
                  </SpotlightCard>
                ))}
              </motion.div>

              <ul aria-label={t("Otras cualidades", "Other strengths")} className="mt-8 flex flex-wrap justify-center gap-2">
                {moreSoftSkills.map((skill, i) => (
                  <li key={i} className="rounded-full border border-gray-200 bg-white px-3.5 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                    {t(skill)}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Tab: Idiomas */}
          {activeTab === "idiomas" && (
            <motion.div
              key="idiomas"
              id="tabpanel-idiomas"
              role="tabpanel"
              aria-label={t("Idiomas", "Languages")}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mx-auto max-w-4xl"
            >
              <motion.div variants={container} initial="hidden" animate="show" className="grid gap-5 md:grid-cols-2 lg:gap-6">
                {languages.map((l, i) => (
                  <SpotlightCard
                    key={i}
                    variants={cardVariant}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 260 }}
                    className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800"
                  >
                    <div className={`service-stage relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br text-white sm:h-44 ${l.color}`}>
                      <Globe aria-hidden="true" strokeWidth={1} className="edu-watermark transition-transform duration-700 group-hover:rotate-45" />
                      <motion.p
                        lang={l.native ? "es" : "en"}
                        className="text-5xl font-extrabold tracking-tight sm:text-6xl"
                        animate={{ rotate: [0, -3, 3, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut", delay: i * 0.5 }}
                      >
                        {l.greeting}
                      </motion.p>
                    </div>

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <h3 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">{t(l.lang)}</h3>
                        <p className={`font-semibold ${l.native ? "text-emerald-700 dark:text-emerald-300" : "text-indigo-700 dark:text-indigo-300"}`}>{t(l.level)}</p>
                      </div>

                      {/* Escala A1 a C2; el nivel ya está escrito arriba */}
                      <div aria-hidden="true" className="mt-5 grid grid-cols-6 gap-1.5">
                        {languageScale.map((step, n) => (
                          <div key={step}>
                            <div className="h-2.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: Math.max(0, Math.min(1, l.steps - n)) }}
                                transition={{ duration: 0.35, delay: 0.35 + n * 0.14, ease: "easeOut" }}
                                className={`h-full origin-left rounded-full bg-gradient-to-r ${l.color}`}
                              />
                            </div>
                            <p className={`mt-1.5 text-center text-xs font-semibold ${n < l.steps ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"}`}>{step}</p>
                          </div>
                        ))}
                      </div>

                      <ul className="mt-5 space-y-2 border-t border-gray-200 pt-5 dark:border-gray-700">
                        {l.facts.map((f, n) => (
                          <li key={n} className="flex items-start gap-2.5 text-gray-600 dark:text-gray-300">
                            <BadgeCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            {t(f)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BadgeCheck, BookOpen, Brain, Cloud, Code2, Compass, Database, GitBranch, Globe, Layers,
  Megaphone, MessageSquare, Monitor, Puzzle, Server, ShoppingBag, Wrench,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { languages, levels, moreSoftSkills, softSkills, technicalSkills, type Level, type SkillIcon, type SoftSkill } from "@/data/skills";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const techIcons: Record<SkillIcon, React.ReactNode> = {
  code: <Code2 size={20} />,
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
              className={`relative flex items-center gap-2 rounded-full px-3.5 py-2 text-sm min-[420px]:px-5 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${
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
              <div role="group" aria-label={t("Resaltar por nivel", "Highlight by level")} className="mb-8 grid gap-2 min-[420px]:grid-cols-2 lg:grid-cols-4">
                {levels.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    aria-pressed={level === l.id}
                    onClick={() => setLevel(level === l.id ? null : l.id)}
                    className={`rounded-xl border px-4 py-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      level === l.id
                        ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-950"
                        : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
                      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${l.dot}`} />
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
              className="mx-auto max-w-md"
            >
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="space-y-4"
              >
                {languages.map((l, i) => {
                  const pct = l.percent;
                  return (
                    <SpotlightCard
                      key={i}
                      variants={cardVariant}
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 260 }}
                      className="rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 p-2 text-white shadow-md"
                            aria-hidden="true"
                          >
                            <Globe size={18} />
                          </span>
                          <span className="font-semibold text-gray-800 dark:text-white">{t(l.lang)}</span>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            l.native
                              ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                              : "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                          }`}
                        >
                          {t(l.level)}
                        </span>
                      </div>

                      {/* Barra de nivel */}
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700"
                        role="progressbar"
                        aria-label={`${t("Nivel de", "Level of")} ${t(l.lang)}`}
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <motion.div
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
                          style={{ width: `${pct}%`, originX: 0 }}
                          className={`h-full rounded-full bg-gradient-to-r ${
                            l.native ? "from-emerald-500 to-teal-400" : "from-indigo-500 to-blue-400"
                          }`}
                        />
                      </div>

                      <p className="mt-3 text-xs text-gray-600 dark:text-gray-400">{t(l.fact)}</p>
                    </SpotlightCard>
                  );
                })}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

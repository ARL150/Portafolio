"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BadgeCheck, BookOpen, Brain, Code2, Compass, Globe, Layers, MessageSquare, Puzzle, type LucideIcon } from "lucide-react";
import RailHint from "@/components/ui/RailHint";
import SectionTitle from "@/components/ui/SectionTitle";
import TechStack from "@/components/sections/TechStack";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { languageScale, languages, moreSoftSkills, softSkills, type SoftSkill } from "@/data/skills";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const softIcons: Record<SoftSkill["icon"], LucideIcon> = {
  chat: MessageSquare, compass: Compass, puzzle: Puzzle, layers: Layers, globe: Globe, book: BookOpen,
};

/** Ancho de cada pieza del mosaico, en columnas de 6 */
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"];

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

  return (
    <section id="habilidades" aria-label={t("Habilidades", "Skills")} className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-24 dark:bg-gray-900/50">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Habilidades", "Skills")}
          subtitle={t("Con qué trabajo, cómo trabajo y en qué idiomas", "What I work with, how I work and in which languages")}
        />

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={t("Categorías de habilidades", "Skill categories")}
          className="mb-5 flex justify-center gap-2 sm:mb-10"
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
              <TechStack />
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
              {/* Mosaico en pantallas grandes, lista compacta en celular */}
              <motion.ul variants={container} initial="hidden" animate="show" className="grid gap-2.5 sm:gap-4 lg:grid-cols-6">
                {softSkills.map((skill, i) => {
                  const Icon = softIcons[skill.icon];
                  return (
                    <motion.li
                      key={i}
                      variants={cardVariant}
                      className={`group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900 sm:rounded-3xl sm:p-7 ${spans[i]}`}
                    >
                      <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br opacity-[0.07] transition-opacity duration-500 group-hover:opacity-20 dark:opacity-[0.12] dark:group-hover:opacity-25 ${skill.color}`} />
                      <Icon aria-hidden="true" strokeWidth={1} className="absolute -bottom-8 -right-6 hidden h-36 w-36 text-gray-900/5 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 dark:text-white/5 sm:block" />
                      <div className="relative flex h-full items-center gap-4 sm:flex-col sm:items-start sm:gap-0">
                        <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md sm:h-12 sm:w-12 ${skill.color}`}>
                          <Icon size={21} />
                        </span>
                        <div className="min-w-0 sm:mt-6 sm:flex sm:flex-1 sm:flex-col">
                          <h3 className="font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl sm:font-extrabold">{t(skill.title)}</h3>
                          <p className="mt-2 hidden max-w-md flex-1 leading-relaxed text-gray-600 dark:text-gray-400 sm:block">{t(skill.text)}</p>
                          <p className="mt-0.5 text-sm leading-snug text-gray-600 dark:text-gray-300 sm:mt-5 sm:flex sm:items-start sm:gap-2 sm:font-semibold sm:text-gray-900 dark:sm:text-white">
                            <BadgeCheck size={17} aria-hidden="true" className="mt-0.5 hidden shrink-0 text-emerald-600 dark:text-emerald-400 sm:block" />
                            {t(skill.proof)}
                          </p>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <p className="mx-auto mt-6 max-w-3xl text-balance text-center text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:mt-8">
                <span className="font-semibold text-gray-900 dark:text-white">{t("También:", "Also:")}</span> {moreSoftSkills.map((x) => t(x)).join(" · ")}
              </p>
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
              <motion.div variants={container} initial="hidden" animate="show" id="rail-idiomas" className="rail relative grid gap-5 md:grid-cols-2 lg:gap-6">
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
              <RailHint railId="rail-idiomas" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

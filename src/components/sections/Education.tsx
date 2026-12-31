"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, ChevronRight, Star, ExternalLink, Trophy } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { education, studyAreas } from "@/data/experience";
import { useLang } from "@/lib/i18n";

const itemVariant = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

const badgeStyle = {
  grade: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  award: "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
  rank: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

export default function Education() {
  const { t } = useLang();
  return (
    <section
      id="educacion"
      aria-label={t("Formación académica", "Education")}
      className="bg-gray-50 px-6 py-24 dark:bg-gray-900/50"
    >
      <div className="mx-auto max-w-3xl">
        <SectionTitle
          title={t("Educación", "Education")}
          subtitle={t("Formación universitaria en México y España", "University education in Mexico and Spain")}
        />

        <div className="relative" role="list" aria-label={t("Historial académico", "Academic history")}>
          {/* Línea animada */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-violet-400 via-violet-300 to-transparent dark:from-violet-600 dark:via-violet-700"
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ staggerChildren: 0.15 }}
            className="space-y-8"
          >
            {education.map((item, i) => {
              return (
                <motion.div
                  key={i}
                  variants={itemVariant}
                  role="listitem"
                  className="relative flex gap-5 pl-14"
                >
                  {/* Ícono */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 280 }}
                    className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-violet-200 bg-white dark:border-violet-700 dark:bg-gray-900"
                  >
                    <GraduationCap size={16} className="text-violet-600 dark:text-violet-400" />
                  </motion.div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 280 }}
                    className="flex-1 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          {t(item.title)}
                        </h3>

                        {/* Nombre institución + link opcional */}
                        {item.url ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm font-medium text-violet-600 hover:text-violet-800 hover:underline focus:outline-none focus:ring-2 focus:ring-violet-500 rounded dark:text-violet-400 dark:hover:text-violet-200"
                            aria-label={`${t("Visitar sitio de", "Visit site of")} ${t(item.organization)}`}
                          >
                            {t(item.organization)}
                            <ExternalLink size={12} aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-violet-600 dark:text-violet-400">
                            {t(item.organization)}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
                          {t(item.period)}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <MapPin size={11} aria-hidden="true" />
                          {t(item.location)}
                        </span>
                      </div>
                    </div>

                    {item.badges && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {item.badges.map((b, j) => (
                          <span key={j} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${badgeStyle[b.kind]}`}>
                            {b.kind === "award" ? <Trophy size={12} aria-hidden="true" /> : <Star size={12} aria-hidden="true" />}
                            {t(b.text)}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.completed && (
                      <div className="mt-4">
                        <div className="mb-1.5 flex justify-between text-xs font-semibold text-gray-700 dark:text-gray-200">
                          <span>{t(item.completed)}</span>
                          <span>100%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700" aria-hidden="true">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
                          />
                        </div>
                      </div>
                    )}

                    {/* Bullets */}
                    {item.bullets.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {item.bullets.map((b, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400"
                            >
                              <ChevronRight
                                size={13}
                                className="mt-0.5 shrink-0 text-violet-400"
                                aria-hidden="true"
                              />
                              {t(b)}
                            </li>
                          ))}
                      </ul>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Áreas de formación */}
        <div className="mt-14 text-center">
          <h3 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-2xl">
            {t("Áreas de formación", "Areas of study")}
          </h3>
          <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
            {studyAreas.map((area, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 dark:border-violet-800 dark:bg-gray-800 dark:text-gray-200"
              >
                {t(area)}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { CheckCheck, ChevronRight, Cloud, Database, Network, Workflow } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { engineeringAreas, type EngineeringArea } from "@/data/engineering";
import { useLang } from "@/lib/i18n";

const icons: Record<EngineeringArea["icon"], React.ReactNode> = {
  process: <Workflow size={20} />,
  database: <Database size={20} />,
  quality: <CheckCheck size={20} />,
  systems: <Network size={20} />,
  cloud: <Cloud size={20} />,
};

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Engineering() {
  const { t } = useLang();

  return (
    <section id="ingenieria" aria-label={t("Ingeniería de software", "Software engineering")} className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Bases de ingeniería", "Engineering foundations")}
          subtitle={t("Lo que hay detrás del código: formación y dónde la he aplicado", "What is behind the code: my training and where I have applied it")}
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6"
        >
          {engineeringAreas.map((area, i) => (
            <SpotlightCard
              key={i}
              variants={card}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 260 }}
              className={`group flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800 ${
                i < 3 ? "lg:col-span-2" : "lg:col-span-3"
              } ${i === engineeringAreas.length - 1 ? "sm:col-span-2" : ""}`}
            >
              <div className="mb-4 flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-flex items-center justify-center rounded-xl bg-gradient-to-br p-2.5 text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 ${area.color}`}
                >
                  {icons[area.icon]}
                </span>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t(area.title)}</h3>
              </div>
              <ul className={`flex-1 gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-gray-400 ${i < 3 ? "space-y-2" : "grid content-start min-[420px]:grid-cols-2"}`}>
                {area.topics.map((topic, j) => (
                  <li key={j} className="flex items-start gap-2">
                    <ChevronRight size={14} className="mt-0.5 shrink-0 text-indigo-500" aria-hidden="true" />
                    {t(topic)}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-gray-200 pt-4 text-sm leading-relaxed text-gray-700 dark:border-gray-700 dark:text-gray-300">
                {t(area.proof)}
              </p>
            </SpotlightCard>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

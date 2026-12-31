"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, CheckCheck, Cloud, Database, Network, Plus, Workflow, type LucideIcon } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { engineeringAreas, type EngineeringArea } from "@/data/engineering";
import { useLang } from "@/lib/i18n";

const icons: Record<EngineeringArea["icon"], LucideIcon> = {
  process: Workflow, database: Database, quality: CheckCheck, systems: Network, cloud: Cloud,
};

/** Renglones que se abren: se leen los cinco temas de un vistazo y el detalle sale al tocar. */
export default function Engineering() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="ingenieria" aria-label={t("Ingeniería de software", "Software engineering")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          title={t("Bases de ingeniería", "Engineering foundations")}
          subtitle={t("Lo que hay detrás del código y dónde lo he aplicado", "What is behind the code and where I have applied it")}
        />

        <div className="border-b border-gray-200 dark:border-gray-800">
          {engineeringAreas.map((area, i) => {
            const Icon = icons[area.icon];
            const on = open === i;
            return (
              <div key={area.icon} className="border-t border-gray-200 dark:border-gray-800">
                <h3>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`base-${area.icon}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex w-full items-center gap-4 rounded-lg py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 sm:gap-6 sm:py-6"
                  >
                    <span aria-hidden="true" className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12 ${area.color}`}>
                      <Icon size={21} />
                    </span>
                    <span className="flex-1 text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-2xl sm:font-extrabold">{t(area.title)}</span>
                    <Plus size={22} aria-hidden="true" className={`shrink-0 text-gray-500 transition-transform duration-300 dark:text-gray-400 ${on ? "rotate-45" : ""}`} />
                  </button>
                </h3>
                <motion.div
                  id={`base-${area.icon}`}
                  initial={false}
                  animate={on ? { height: "auto", opacity: 1, visibility: "visible" } : { height: 0, opacity: 0, transitionEnd: { visibility: "hidden" } }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-4 pb-6 sm:gap-8 sm:pb-8 sm:pl-[4.5rem] md:grid-cols-2">
                    <ul className="flex flex-wrap content-start gap-2">
                      {area.topics.map((topic, j) => (
                        <li key={j} className="rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-800 dark:bg-gray-800 dark:text-gray-200">{t(topic)}</li>
                      ))}
                    </ul>
                    <p className="flex items-start gap-2.5 leading-relaxed text-gray-700 dark:text-gray-300">
                      <BadgeCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {t(area.proof)}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

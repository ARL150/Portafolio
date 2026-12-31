"use client";

import { motion } from "framer-motion";
import { Briefcase, ChevronRight, Code2, DraftingCompass, FlaskConical, LifeBuoy, MapPin, MessagesSquare, Rocket } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { lifecycle, workExperience } from "@/data/experience";
import { useLang } from "@/lib/i18n";

/** Ícono y color de cada paso, en el mismo orden que `lifecycle`. */
const stepStyles = [
  { icon: MessagesSquare, color: "from-indigo-500 to-blue-600" },
  { icon: DraftingCompass, color: "from-sky-500 to-sky-600" },
  { icon: Code2, color: "from-teal-500 to-teal-600" },
  { icon: FlaskConical, color: "from-emerald-500 to-emerald-600" },
  { icon: Rocket, color: "from-amber-500 to-orange-600" },
  { icon: LifeBuoy, color: "from-rose-500 to-rose-600" },
];

const fill = { duration: 1.8, ease: "easeInOut" as const };

const itemVariant = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Experience() {
  const { t } = useLang();
  return (
    <section id="experiencia" aria-label={t("Experiencia profesional", "Professional experience")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <SectionTitle
          title={t("Experiencia", "Experience")}
          subtitle={t("Mi trayectoria profesional", "My professional background")}
        />

        <div className="relative" role="list" aria-label={t("Historial de trabajo", "Work history")}>
          {/* Línea animada */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-indigo-400 via-indigo-300 to-transparent dark:from-indigo-600 dark:via-indigo-700"
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-40px" }}
            transition={{ staggerChildren: 0.15 }}
            className="space-y-4 sm:space-y-8"
          >
            {workExperience.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariant}
                role="listitem"
                className="relative flex gap-5 pl-12 sm:pl-14"
              >
                {/* Ícono */}
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1, type: "spring", stiffness: 280 }}
                  className="absolute left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-indigo-200 bg-white dark:border-indigo-700 dark:bg-gray-900"
                >
                  <Briefcase size={16} className="text-indigo-600 dark:text-indigo-400" />
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 280 }}
                  className="flex-1 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800"
                >
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{t(item.title)}</h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {t(item.organization)}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:flex-col sm:items-end sm:gap-1">
                      <span className="whitespace-nowrap rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
                        {t(item.period)}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <MapPin size={11} aria-hidden="true" />
                        {t(item.location)}
                      </span>
                    </div>
                  </div>

                  {/* Bullets */}
                  {item.bullets.length > 0 && (
                    <ul className="mt-3 space-y-1.5 max-sm:[&>li:nth-child(n+3)]:hidden">
                      {item.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <ChevronRight size={13} className="mt-0.5 shrink-0 text-indigo-400" aria-hidden="true" />
                          {t(b)}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Ciclo completo de desarrollo */}
      <div className="mx-auto mt-12 max-w-6xl sm:mt-24">
        <div className="text-center">
          <h3 className="text-balance text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
            {t("Llevo el proyecto ", "I take projects ")}
            <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 bg-clip-text text-transparent dark:from-indigo-400 dark:via-sky-400 dark:to-cyan-300">
              {t("de principio a fin", "from start to finish")}
            </span>
          </h3>
          <p className="mx-auto mt-2 max-w-2xl text-balance text-base sm:mt-4 sm:text-lg text-gray-600 dark:text-gray-400">
            {t("Desde la primera plática con el cliente hasta el soporte después de la entrega.", "From the first conversation with the client to support after delivery.")}
          </p>
        </div>

        <div className="relative mt-6 sm:mt-12 lg:mt-16">
          {/* Línea que une los pasos: vertical en celular, horizontal en pantallas grandes.
              La visibilidad se mide en el riel, porque el relleno empieza con tamaño cero */}
          <motion.div
            aria-hidden="true"
            initial="empty"
            whileInView="full"
            viewport={{ once: true, amount: 0.3 }}
            className="absolute bottom-8 left-7 top-7 hidden w-1 -translate-x-1/2 rounded-full bg-gray-200 dark:bg-gray-800 sm:block lg:hidden"
          >
            <motion.div variants={{ empty: { scaleY: 0 }, full: { scaleY: 1 } }} transition={fill} className="h-full origin-top rounded-full bg-gradient-to-b from-indigo-500 via-sky-500 to-cyan-400" />
          </motion.div>
          <motion.div
            aria-hidden="true"
            initial="empty"
            whileInView="full"
            viewport={{ once: true, amount: 0.3 }}
            className="absolute left-[8.33%] right-[8.33%] top-[1.875rem] hidden h-1 rounded-full bg-gray-200 dark:bg-gray-800 lg:block"
          >
            <motion.div variants={{ empty: { scaleX: 0 }, full: { scaleX: 1 } }} transition={fill} className="h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400" />
          </motion.div>

          <ol className="relative grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-1 sm:gap-8 lg:grid-cols-6 lg:gap-4">
            {lifecycle.map(({ step, text }, i) => {
              const { icon: Icon, color } = stepStyles[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.12, ease: "easeOut" }}
                  className="group flex gap-5 max-sm:flex-col max-sm:items-center max-sm:gap-2 max-sm:text-center lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-12 w-12 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ring-white sm:ring-8 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-110 dark:ring-gray-950 lg:h-16 lg:w-16 ${color}`}
                  >
                    <Icon size={26} />
                  </span>
                  <div className="lg:mt-5">
                    <p className="text-[13px] font-bold tracking-tight sm:text-lg text-gray-900 dark:text-white">{t(step)}</p>
                    <p className="mt-1 hidden leading-relaxed text-gray-600 sm:block dark:text-gray-400 lg:text-sm">{t(text)}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

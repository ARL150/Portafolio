"use client";

import { motion } from "framer-motion";
import { Briefcase, Check, Code2, DraftingCompass, FlaskConical, LifeBuoy, MessagesSquare, MonitorCog, Rocket } from "lucide-react";
import RailHint from "@/components/ui/RailHint";
import SectionTitle from "@/components/ui/SectionTitle";
import { lifecycle, workExperience } from "@/data/experience";
import { useLang } from "@/lib/i18n";

/** Mismo orden que `workExperience` */
const jobStyles = [
  { icon: Rocket, color: "" },
  { icon: MonitorCog, color: "from-teal-500 to-emerald-600" },
  { icon: Briefcase, color: "from-amber-500 to-orange-600" },
];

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

export default function Experience() {
  const { t } = useLang();
  return (
    <section id="experiencia" aria-label={t("Experiencia profesional", "Professional experience")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Experiencia", "Experience")}
          subtitle={t("Trabajando desde 2019, y con clientes propios desde 2024", "Working since 2019, with my own clients since 2024")}
        />

        {/* El puesto actual en grande y los demás al lado; en celular se deslizan */}
        <motion.ol
          id="rail-experiencia"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="rail relative grid gap-4 lg:grid-cols-5 lg:grid-rows-2"
        >
          {workExperience.map((item, i) => {
            const { icon: Icon, color } = jobStyles[i];
            const main = i === 0;
            return (
              <li
                key={i}
                className={`group relative flex flex-col overflow-hidden rounded-3xl p-5 sm:p-7 ${
                  main
                    ? "bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-700 text-white lg:col-span-3 lg:row-span-2 lg:p-10"
                    : "border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900 lg:col-span-2"
                }`}
              >
                <Icon aria-hidden="true" strokeWidth={0.75} className={`pointer-events-none absolute -bottom-10 -right-8 transition-transform duration-500 group-hover:-rotate-12 ${main ? "h-56 w-56 opacity-15 lg:h-80 lg:w-80" : "h-40 w-40 text-gray-900/5 dark:text-white/5"}`} />
                <div className="relative flex items-center justify-between gap-3">
                  <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white ${main ? "bg-white/20 ring-1 ring-white/30 lg:h-14 lg:w-14" : `bg-gradient-to-br shadow-md ${color}`}`}>
                    <Icon size={23} />
                  </span>
                  <span className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-semibold ${main ? "bg-white text-indigo-800" : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100"}`}>{t(item.period)}</span>
                </div>
                <h3 className={`relative mt-5 font-extrabold leading-tight tracking-tight ${main ? "text-2xl lg:mt-8 lg:text-[2.5rem]" : "text-xl text-gray-900 dark:text-white"}`}>{t(item.title)}</h3>
                <p className={`relative mt-1.5 font-semibold ${main ? "text-indigo-50 lg:text-xl" : "text-indigo-700 dark:text-indigo-300"}`}>{t(item.organization)}</p>
                <ul className={`relative mt-4 space-y-2 leading-snug ${main ? "text-[15px] max-sm:[&>li:nth-child(n+4)]:hidden lg:mt-auto lg:space-y-3 lg:pt-8 lg:text-[17px]" : "text-[15px] text-gray-600 dark:text-gray-400"}`}>
                  {item.bullets.map((b, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <Check size={17} strokeWidth={2.75} aria-hidden="true" className={`mt-0.5 shrink-0 ${main ? "text-cyan-200" : "text-emerald-600 dark:text-emerald-400"}`} />
                      {t(b)}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </motion.ol>
        <RailHint railId="rail-experiencia" />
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

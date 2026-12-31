"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Binary, Check, Code2, Cpu, Database, ExternalLink, GraduationCap, MapPin, Network, Plane, School, Sigma, Star, Trophy } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { education, studyAreas, type EducationItem } from "@/data/experience";
import { useLang } from "@/lib/i18n";

const areaIcons = { code: Code2, database: Database, network: Network, compiler: Binary, chip: Cpu, math: Sigma };

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};
const box = "overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-2xl dark:border-gray-700 dark:bg-gray-800";

function Meta({ item }: { item: EducationItem }) {
  const { t } = useLang();
  return (
    <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 dark:text-gray-400">
      <span className="font-semibold text-gray-800 dark:text-gray-200">{t(item.period)}</span>
      <span className="flex items-center gap-1.5">
        <MapPin size={14} aria-hidden="true" />
        {t(item.location)}
      </span>
    </p>
  );
}

function Organization({ item }: { item: EducationItem }) {
  const { t } = useLang();
  const style = "font-semibold text-violet-700 dark:text-violet-300";
  if (!item.url) return <p className={style}>{t(item.organization)}</p>;
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t("Visitar sitio de", "Visit site of")} ${t(item.organization)}`}
      className={`relative z-20 rounded hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${style}`}
    >
      {t(item.organization)}
      <ExternalLink size={13} aria-hidden="true" className="ml-1.5 inline" />
    </a>
  );
}

function Bullets({ item }: { item: EducationItem }) {
  const { t } = useLang();
  return (
    <ul className="mt-5 space-y-2.5">
      {item.bullets.map((b, i) => (
        <li key={i} className="flex items-start gap-2.5 text-gray-600 dark:text-gray-300">
          <Check size={17} strokeWidth={2.5} aria-hidden="true" className="mt-1 shrink-0 text-violet-600 dark:text-violet-400" />
          {t(b)}
        </li>
      ))}
    </ul>
  );
}

export default function Education() {
  const { t } = useLang();
  const [degree, exchange, school] = education;

  return (
    <section id="educacion" aria-label={t("Formación académica", "Education")} className="bg-gray-50 px-4 py-24 dark:bg-gray-900/50 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("Educación", "Education")} subtitle={t("Formación universitaria en México y España", "University education in Mexico and Spain")} />

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="grid gap-5 lg:grid-cols-5 lg:gap-6">
          {/* Carrera */}
          <SpotlightCard variants={card} className={`${box} grid lg:col-span-5 lg:grid-cols-5`}>
            <div className="service-stage relative flex flex-col justify-between gap-8 overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-7 text-white sm:p-9 lg:col-span-2">
              <GraduationCap aria-hidden="true" strokeWidth={1} className="edu-watermark" />
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/20 px-3.5 py-1.5 text-sm font-semibold">
                <Star size={14} fill="currentColor" aria-hidden="true" />
                {t("Promedio general", "Overall GPA")}
              </p>
              <p className="flex items-end gap-2">
                <span className="text-7xl font-extrabold leading-none tracking-tighter sm:text-8xl">9.65</span>
                <span className="pb-1.5 text-2xl font-semibold text-white/90">/ 10</span>
              </p>
              <div className="flex items-center gap-3 rounded-2xl bg-black/25 p-4">
                <Trophy size={26} aria-hidden="true" className="shrink-0 text-amber-300" />
                <p className="leading-tight">
                  <span className="block font-bold">{t("Desempeño Sobresaliente", "Outstanding Performance")}</span>
                  <span className="text-sm text-white/90">{t("EGEL-CENEVAL, examen nacional", "EGEL-CENEVAL, national exam")}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-9 lg:col-span-3">
              <h3 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl">{t(degree.title)}</h3>
              <div className="mt-2 text-lg">
                <Organization item={degree} />
              </div>
              <div className="mt-2">
                <Meta item={degree} />
              </div>
              <Bullets item={degree} />
              {degree.completed && (
                <div className="mt-7">
                  <p className="mb-2 flex justify-between text-sm font-semibold text-gray-800 dark:text-gray-100">
                    <span>{t(degree.completed)}</span>
                    <span>100%</span>
                  </p>
                  <div className="h-2.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700" aria-hidden="true">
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
            </div>
          </SpotlightCard>

          {/* Intercambio */}
          <SpotlightCard variants={card} whileHover={{ y: -5 }} className={`${box} flex flex-col lg:col-span-3`}>
            <div aria-hidden="true" className="service-stage relative overflow-hidden bg-gradient-to-br from-sky-600 to-indigo-700 px-6 py-8 text-white sm:px-9">
              <div className="flex items-center gap-3 text-sm font-bold sm:gap-4 sm:text-base">
                <span>Aguascalientes</span>
                <span className="relative h-6 flex-1">
                  <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-white/50" />
                  <motion.span
                    className="absolute inset-y-0 -ml-3 flex items-center"
                    animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut", times: [0, 0.12, 0.88, 1] }}
                  >
                    <Plane size={24} fill="currentColor" className="rotate-45" />
                  </motion.span>
                </span>
                <span>Granada</span>
              </div>
            </div>
            <div className="flex-1 p-7 sm:p-8">
              <h3 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-2xl">{t(exchange.title)}</h3>
              <div className="mt-2">
                <Organization item={exchange} />
              </div>
              <div className="mt-2">
                <Meta item={exchange} />
              </div>
              <Bullets item={exchange} />
              {exchange.badges?.map((b, i) => (
                <p key={i} className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3.5 py-1.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <Star size={14} aria-hidden="true" />
                  {t(b.text)}
                </p>
              ))}
            </div>
          </SpotlightCard>

          {/* Preparatoria */}
          <SpotlightCard variants={card} whileHover={{ y: -5 }} className={`${box} flex flex-col lg:col-span-2`}>
            <div aria-hidden="true" className="service-stage relative flex min-h-32 flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
              <School size={64} strokeWidth={1.25} />
            </div>
            <div className="p-7 sm:p-8">
              <h3 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-2xl">{t(school.title)}</h3>
              <div className="mt-2">
                <Organization item={school} />
              </div>
              <div className="mt-2">
                <Meta item={school} />
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Áreas de formación */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">{t("Áreas de formación", "Areas of study")}</h3>
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">{t("Lo que estudié y dónde lo llevé a la práctica", "What I studied and where I put it into practice")}</p>
        </div>
        <motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {studyAreas.map((area, i) => {
            const Icon = areaIcons[area.icon];
            return (
              <motion.li key={i} variants={card} whileHover={{ y: -7 }} className={`group flex flex-col ${box}`}>
                <div className={`service-stage relative flex min-h-28 items-end overflow-hidden bg-gradient-to-br p-5 text-white ${area.color}`}>
                  <Icon aria-hidden="true" strokeWidth={1.25} className="edu-watermark transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110" />
                  <h4 className="max-w-[75%] text-xl font-extrabold leading-tight tracking-tight">{t(area.title)}</h4>
                </div>
                <ul className="flex flex-1 flex-wrap content-start gap-2 p-5">
                  {area.subjects.map((s, j) => (
                    <li key={j} className="rounded-full bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-100">
                      {t(s)}
                    </li>
                  ))}
                </ul>
                <p className="mx-5 mb-5 flex items-start gap-2.5 rounded-xl bg-emerald-50 p-3.5 text-sm font-semibold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-100">
                  <BadgeCheck size={18} className="mt-px shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {t(area.applied)}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

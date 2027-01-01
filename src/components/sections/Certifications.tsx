"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import TechLogo from "@/components/ui/TechLogo";
import { certifications, certKinds, type Certification } from "@/data/certifications";
import { useLang } from "@/lib/i18n";
import type { Translate } from "@/lib/lang";

const [main, ...rest] = certifications;

const tone = {
  orange: "border-orange-500/25 bg-orange-500/10",
  red: "border-red-500/25 bg-red-500/10",
  blue: "border-blue-500/25 bg-blue-500/10",
  green: "border-green-500/25 bg-green-500/10",
};

const meta = (c: Certification, t: Translate) => [t(c.date), c.hours && `${c.hours} ${t("horas", "hours")}`].filter(Boolean).join(" · ");
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-40px" } };

export default function Certifications() {
  const { t } = useLang();
  return (
    <section id="certificaciones" aria-label={t("Certificaciones y cursos", "Certifications and courses")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Certificaciones", "Certifications")}
          subtitle={t("Certificación profesional, formación académica y cursos técnicos", "Professional certification, academic training and technical courses")}
        />

        <div className="grid gap-4 lg:grid-cols-[2fr_3fr] lg:gap-6">
          {/* La certificación profesional, en grande */}
          <motion.article
            {...reveal}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white sm:p-8"
          >
            <Award aria-hidden="true" strokeWidth={0.8} className="absolute -bottom-10 -right-10 h-52 w-52 text-white/15 sm:h-64 sm:w-64" />
            <p className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{t(certKinds[main.group])}</p>
            <h3 className="mt-5 text-balance text-2xl font-extrabold leading-tight tracking-tight sm:mt-8 sm:text-4xl">{t(main.short)}</h3>
            <p className="mt-2 font-medium text-blue-100">{main.issuer} · {meta(main, t)}</p>
            <p className="relative mt-4 max-w-md leading-relaxed text-blue-50 max-sm:hidden">{t(main.description)}</p>
            <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 lg:mt-auto lg:pt-8">
              <a
                href={main.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("Ver credencial de", "View credential for")} ${main.title}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-700"
              >
                {t("Ver credencial", "View credential")}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <span className="font-mono text-sm text-blue-100">ID {main.credentialId}</span>
            </div>
          </motion.article>

          <ul className="divide-y divide-gray-200 dark:divide-gray-800">
            {rest.map((c, i) => (
              <motion.li key={c.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.07 }} className="group flex items-center gap-4 py-4 first:pt-1 last:pb-1 sm:gap-5 sm:py-5">
                <span aria-hidden="true" className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 sm:h-16 sm:w-16 ${tone[c.color]}`}>
                  {c.logo ? <TechLogo name={c.logo} className="h-7 w-7 sm:h-9 sm:w-9" /> : <Award strokeWidth={1.75} className="h-7 w-7 text-blue-600 dark:text-blue-400 sm:h-9 sm:w-9" />}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold leading-snug tracking-tight text-gray-900 dark:text-white sm:text-lg">{t(c.short)}</h3>
                  <p className="text-[13px] text-gray-600 dark:text-gray-400 sm:text-sm">{t(certKinds[c.group])} · {c.issuer}</p>
                  <p className="mt-0.5 text-[13px] text-gray-600 sm:text-sm dark:text-gray-400">{meta(c, t)}</p>
                  <p className="sr-only">{t(c.description)}</p>
                </div>
                {c.credentialUrl && (
                  <a
                    href={c.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t("Ver credencial de", "View credential for")} ${c.title}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-900 transition-colors hover:border-indigo-600 hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:text-white sm:w-auto sm:px-5"
                  >
                    <span className="hidden sm:inline">{t("Ver credencial", "View credential")}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

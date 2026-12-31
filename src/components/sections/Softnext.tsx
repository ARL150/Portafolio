"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Boxes, Building2, Cloud, Database, ExternalLink, Globe, Plug, ShoppingBag, Workflow } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";
import { tx } from "@/lib/lang";

const solutions = [
  { icon: Building2, text: tx("Aplicaciones empresariales", "Business applications") },
  { icon: Boxes, text: tx("Sistemas administrativos", "Administrative systems") },
  { icon: ShoppingBag, text: tx("Tiendas en línea", "Online stores") },
  { icon: Globe, text: tx("Desarrollo web", "Web development") },
  { icon: Workflow, text: tx("Automatización de procesos", "Process automation") },
  { icon: Plug, text: tx("Integraciones", "Integrations") },
  { icon: Database, text: tx("Bases de datos", "Databases") },
  { icon: Cloud, text: tx("Despliegue en la nube", "Cloud deployment") },
];

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

export default function Softnext() {
  const { t } = useLang();

  return (
    <section id="softnext" aria-label="Softnext" className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-24 dark:bg-gray-900/50">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Softnext"
          subtitle={t("Mi iniciativa de desarrollo y emprendimiento tecnológico", "My software development and tech venture")}
        />

        <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.a
            href="https://www.softnext.tech"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Visitar softnext.tech", "Visit softnext.tech")}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
            className="group block overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-xl shadow-indigo-950/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900"
          >
            <span className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
              <span className="ml-2 flex-1 rounded-md bg-white px-2 py-0.5 text-[11px] text-gray-500 dark:bg-gray-800 dark:text-gray-400">softnext.tech</span>
            </span>
            <span className="relative block aspect-[16/10] overflow-hidden">
              <Image
                src="/images/projects/softnext-inicio.webp"
                alt={t("Página de inicio de Softnext", "Softnext home page")}
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </span>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{t("Fundador y desarrollador", "Founder and developer")}</p>
            <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              {t("Software a la medida para negocios reales", "Custom software for real businesses")}
            </h3>
            <p className="mt-4 leading-relaxed text-gray-600 dark:text-gray-400">
              {t(
                "Con Softnext me encargo del proyecto completo: escucho el problema, diseño la solución, la programo, la publico y le doy mantenimiento. De aquí salieron el sistema notarial, las tiendas en línea y los sitios que ves en Proyectos.",
                "With Softnext I handle the whole project: I listen to the problem, design the solution, build it, publish it and maintain it. The notary system, online stores and websites you see under Projects came out of it."
              )}
            </p>

            <ul className="mt-6 hidden gap-x-6 gap-y-3 sm:grid sm:grid-cols-2">
              {solutions.map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm font-medium text-gray-700 dark:text-gray-300">
                  <Icon size={17} className="shrink-0 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                  {t(text)}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center sm:mt-8 gap-x-6 gap-y-3">
              <a
                href="https://www.softnext.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus-visible:ring-offset-gray-950"
              >
                {t("Visitar softnext.tech", "Visit softnext.tech")}
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              <a href="#proyectos" className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-400">
                {t("Ver los proyectos", "See the projects")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

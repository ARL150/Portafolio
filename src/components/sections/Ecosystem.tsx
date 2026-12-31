"use client";

import { motion } from "framer-motion";
import { ArrowRight, Cloud, Database, Monitor, Rocket, Server } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TechLogo from "@/components/ui/TechLogo";
import { useLang } from "@/lib/i18n";
import { tx } from "@/lib/lang";

/** `path`: tecnologías del recorrido de ejemplo. */
const layers = [
  {
    icon: Monitor,
    name: "Frontend",
    text: tx("Lo que la persona ve y usa.", "What people see and use."),
    color: "from-sky-500 to-cyan-500",
    path: ["React", "Astro"],
    more: ["Next.js", "Angular", "Tailwind CSS"],
  },
  {
    icon: Server,
    name: "Backend",
    text: tx("Reglas del negocio y APIs.", "Business rules and APIs."),
    color: "from-sky-500 to-indigo-500",
    path: ["Node.js", "REST APIs"],
    more: ["Express", "FastAPI"],
  },
  {
    icon: Database,
    name: tx("Base de datos", "Database"),
    text: tx("Información, usuarios y permisos.", "Data, users and permissions."),
    color: "from-emerald-500 to-teal-500",
    path: ["Supabase", "Firebase", "PostgreSQL"],
    more: ["MongoDB"],
  },
  {
    icon: Cloud,
    name: "Cloud",
    text: tx("Dónde vive el sistema.", "Where the system lives."),
    color: "from-orange-500 to-amber-500",
    path: ["Vercel", "Cloudflare"],
    more: ["AWS", "Oracle Cloud"],
  },
  {
    icon: Rocket,
    name: tx("Despliegue", "Deployment"),
    text: tx("Del código a producción.", "From code to production."),
    color: "from-rose-500 to-red-500",
    path: ["Git", "GitHub"],
    more: ["Docker", "Linux"],
  },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function Ecosystem() {
  const { t } = useLang();

  return (
    <section id="ecosistema" aria-label={t("Ecosistema tecnológico", "Technology ecosystem")} className="hidden md:block px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Ecosistema tecnológico", "Technology ecosystem")}
          subtitle={t("Las capas que conecto para llevar una idea a producción", "The layers I connect to take an idea to production")}
        />

        <motion.ol
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6"
        >
          {layers.map(({ icon: Icon, name, text, color, path, more }, i) => (
            <li key={i} className="relative flex">
              <SpotlightCard
                variants={card}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 260 }}
                className="group flex w-full flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
              >
                <span
                  aria-hidden="true"
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${color} text-white shadow-md transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                >
                  <Icon size={20} />
                </span>
                <h3 className="font-semibold text-gray-900 dark:text-white">{t(name)}</h3>
                <p className="mb-4 mt-1 text-sm text-gray-600 dark:text-gray-400">{t(text)}</p>

                <ul className="space-y-2 text-sm">
                  {path.map((tech) => (
                    <li
                      key={tech}
                      className="flex items-center gap-2 rounded-lg bg-indigo-50 px-2.5 py-1.5 font-semibold text-indigo-900 dark:bg-indigo-950 dark:text-indigo-100"
                    >
                      <TechLogo name={tech} className="h-4 w-4 shrink-0 text-gray-900 dark:text-white" />
                      {tech}
                    </li>
                  ))}
                  {more.map((tech) => (
                    <li key={tech} className="flex items-center gap-2 px-2.5 py-1 text-gray-600 dark:text-gray-400">
                      <TechLogo name={tech} className="h-4 w-4 shrink-0 text-gray-900 dark:text-white" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>

              {/* Flecha hacia la siguiente capa: abajo en celular, a la derecha en escritorio */}
              {i < layers.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[1.9rem] left-1/2 z-10 -translate-x-1/2 text-indigo-500 sm:hidden lg:-right-[1.35rem] lg:bottom-auto lg:left-auto lg:top-8 lg:block lg:translate-x-0"
                >
                  <ArrowRight size={20} className="rotate-90 lg:rotate-0" />
                </span>
              )}
            </li>
          ))}
        </motion.ol>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-gray-600 dark:text-gray-400">
          {t(
            "Lo resaltado es un ejemplo de arquitectura. Cada proyecto usa la combinación que necesita, no todas a la vez.",
            "Highlighted items show one example architecture. Each project uses the combination it needs, not all of them at once."
          )}
        </p>
      </div>
    </section>
  );
}

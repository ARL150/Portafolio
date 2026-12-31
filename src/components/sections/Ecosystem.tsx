"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Braces, Cloud, Database, Monitor, Rocket, Server } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import TechLogo from "@/components/ui/TechLogo";
import { useLang } from "@/lib/i18n";
import { tx } from "@/lib/lang";

/** `path`: las que más uso en esa capa; van primero. */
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

const LOOP = 7;

export default function Ecosystem() {
  const { t } = useLang();
  const still = !!useReducedMotion();

  return (
    <section id="ecosistema" aria-label={t("Ecosistema tecnológico", "Technology ecosystem")} className="hidden px-6 py-24 md:block">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Ecosistema tecnológico", "Technology ecosystem")}
          subtitle={t("Las capas que conecto para llevar una idea a producción", "The layers I connect to take an idea to production")}
        />

        <div className="relative overflow-hidden rounded-[2rem] bg-gray-950 px-6 pb-12 pt-14 shadow-2xl shadow-indigo-950/30 ring-1 ring-white/10 lg:px-10">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(45%_60%_at_15%_0%,rgba(14,165,233,0.28),transparent),radial-gradient(45%_60%_at_50%_10%,rgba(16,185,129,0.16),transparent),radial-gradient(45%_60%_at_90%_0%,rgba(249,115,22,0.24),transparent)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(black,transparent_75%)]" />

          <ol className="relative grid grid-cols-5 gap-3 lg:gap-6">
            {/* Línea que une las capas y la señal que la recorre, de centro a centro */}
            <li aria-hidden="true" className="absolute left-[10%] right-[10%] top-8 h-0.5 -translate-y-1/2 bg-gradient-to-r from-sky-500 via-emerald-500 to-rose-500 opacity-60 lg:top-10" />
            {!still && (
              <li aria-hidden="true" className="absolute left-[10%] right-[10%] top-8 lg:top-10">
                <motion.span
                  className="absolute h-1.5 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-white to-white shadow-[0_0_22px_5px_rgb(125_211_252/0.7)]"
                  animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                  transition={{ duration: LOOP, repeat: Infinity, ease: "linear", opacity: { duration: LOOP, repeat: Infinity, times: [0, 0.05, 0.95, 1] } }}
                />
              </li>
            )}

            {layers.map(({ icon: Icon, name, text, color, path, more }, i) => {
              // Cada nodo se enciende justo cuando pasa la señal
              const at = i / (layers.length - 1);
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex min-w-0 flex-col items-center text-center"
                >
                  <span aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center lg:h-20 lg:w-20">
                    {!still && (
                      <motion.span
                        className={`absolute inset-0 rounded-3xl bg-gradient-to-br blur-xl ${color}`}
                        animate={{ opacity: [0.25, 1, 0.25], scale: [1, 1.35, 1] }}
                        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: LOOP - 1.6, delay: Math.max(0, at * LOOP - 0.8) }}
                      />
                    )}
                    <span className={`relative flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br text-white ring-4 ring-gray-950 ${color}`}>
                      <Icon className="h-7 w-7 lg:h-9 lg:w-9" strokeWidth={1.75} />
                    </span>
                  </span>
                  <h3 className="mt-5 text-base font-extrabold tracking-tight text-white lg:text-xl">{t(name)}</h3>
                  <p className="mt-1.5 text-sm leading-snug text-gray-300 lg:min-h-10">{t(text)}</p>

                  <ul className="mt-7 w-full space-y-1.5">
                    {[...path, ...more].map((tech) => (
                      <li key={tech} className="flex items-center gap-2 rounded-xl px-1.5 py-2 text-left text-xs font-semibold text-gray-100 transition-colors hover:bg-white/10 lg:gap-3 lg:px-3 lg:text-[15px]">
                        {tech === "REST APIs"
                          ? <Braces aria-hidden="true" className="h-5 w-5 shrink-0 text-sky-400 lg:h-6 lg:w-6" />
                          : <TechLogo name={tech} className="h-5 w-5 shrink-0 text-white lg:h-6 lg:w-6" />}
                        {tech}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-sm text-gray-600 dark:text-gray-400">
          {t("Cada proyecto usa la combinación que necesita, no todas a la vez.", "Each project uses the combination it needs, not all of them at once.")}
        </p>
      </div>
    </section>
  );
}

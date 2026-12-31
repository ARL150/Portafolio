"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import { clientCount, liveCount } from "@/data/projects";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const stats = [
  { end: liveCount,   suffix: "",  label: tx("Proyectos en producción", "Projects in production"), decimals: 0 },
  { end: clientCount, suffix: "",  label: tx("Clientes", "Clients"),             decimals: 0 },
  { end: 2,           suffix: "+", label: tx("Años como freelance", "Years freelancing"),  decimals: 0 },
  { end: 9.65,        suffix: "",  label: tx("Promedio UAA", "GPA at UAA (out of 10)"),         decimals: 2 },
];

function CountUp({ end, suffix, decimals }: { end: number; suffix: string; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const format = (v: number) => v.toFixed(decimals);
  // Parte del valor real: sin JavaScript, en buscadores y con movimiento reducido nunca se lee un cero
  const [display, setDisplay] = useState(format(end));

  useEffect(() => {
    if (!inView || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(0, end, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return controls.stop;
  }, [inView, end, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}{suffix}
    </span>
  );
}

export default function About() {
  const { t } = useLang();
  return (
    <section id="sobre-mi" aria-label={t("Sobre mí", "About me")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          title={t("Sobre mí", "About me")}
          subtitle={t("Un poco de contexto sobre quién soy y qué me mueve", "A bit of context on who I am and what drives me")}
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-12 md:items-center">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: "spring", stiffness: 280 }}
              className="relative aspect-square w-40 overflow-hidden rounded-3xl md:aspect-[4/5] md:w-full bg-gradient-to-b from-indigo-100 to-cyan-200 shadow-2xl shadow-indigo-950/15 ring-1 ring-gray-200 dark:ring-white/10 md:max-w-sm"
            >
              <Image
                src="/images/profile.jpg"
                alt={t("Foto de Abraham Robledo", "Photo of Abraham Robledo")}
                fill
                className="object-cover object-top"
                sizes="(min-width: 768px) 384px, 160px"
              />
              {/* Degradado sutil en la base */}
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="space-y-4 sm:space-y-5"
          >
            <p className="text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
              {t(
                "Soy desarrollador de software full stack. A través de Softnext y de proyectos independientes construyo sistemas empresariales, tiendas en línea e integraciones para clientes reales, desde los requerimientos hasta el despliegue y el mantenimiento.",
                "I'm a full stack software developer. Through Softnext and independent projects I build business systems, online stores and integrations for real clients, from requirements to deployment and maintenance."
              )}
            </p>
            <p className="text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
              {t(
                "En diciembre de 2026 terminé Ingeniería en Sistemas Computacionales en la Universidad Autónoma de Aguascalientes, con promedio de 9.65 y Desempeño Sobresaliente en el EGEL-CENEVAL. En 2025 hice un intercambio en la Universidad de Granada, España.",
                "In December 2026 I completed my degree in Computer Systems Engineering at Universidad Autónoma de Aguascalientes, with a 9.65/10 GPA and Outstanding Performance in Mexico's national graduation exam (EGEL-CENEVAL). In 2025 I did an exchange at the University of Granada, Spain."
              )}
            </p>
            <p className="hidden text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:block sm:text-lg">
              {t(
                "Me interesan la arquitectura web, las bases de datos, la nube y automatizar lo que todavía se hace a mano.",
                "I'm interested in web architecture, databases, the cloud and automating what is still done by hand."
              )}
            </p>

            {/* Stats con count-up */}
            <div className="grid grid-cols-4 gap-2 pt-2 sm:grid-cols-2 sm:gap-4 sm:pt-4" role="list" aria-label={t("Estadísticas", "Stats")}>
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  role="listitem"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  whileHover={{ scale: 1.06 }}
                  className="text-center rounded-xl bg-gray-50 px-1 py-3 dark:bg-gray-800/60 sm:p-4"
                >
                  <p className="text-xl font-extrabold text-indigo-600 sm:text-3xl dark:text-indigo-400">
                    <CountUp end={stat.end} suffix={stat.suffix} decimals={stat.decimals} />
                  </p>
                  <p className="text-[11px] leading-tight text-gray-600 dark:text-gray-400 sm:text-sm">{t(stat.label)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

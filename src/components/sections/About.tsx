"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease },
});

/** Lo que se debe captar aunque solo se lea por encima */
const Key = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-gray-900 dark:text-white">{children}</strong>;

export default function About() {
  const { t, lang } = useLang();
  return (
    <section id="sobre-mi" aria-label={t("Sobre mí", "About me")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title={t("Sobre mí", "About me")}
          subtitle={t("Un poco de contexto sobre quién soy y qué me mueve", "A bit of context on who I am and what drives me")}
        />

        {/* En celular la foto y el saludo comparten renglón; en grande la foto ocupa toda la izquierda */}
        <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-x-5 gap-y-6 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] md:gap-x-12 md:gap-y-5 lg:gap-x-16">
          <motion.div
            {...rise(0)}
            className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-2xl shadow-indigo-950/15 ring-1 ring-gray-200 dark:ring-white/10 md:row-span-2 md:aspect-[4/5]"
          >
            <Image
              src="/images/profile.jpg"
              alt={t("Foto de Abraham Robledo", "Photo of Abraham Robledo")}
              fill
              className="object-cover object-[50%_35%] md:object-top"
              sizes="(min-width: 768px) 352px, 112px"
            />
          </motion.div>

          <motion.h3 {...rise(0.08)} className="text-[2rem] font-extrabold leading-[1.05] tracking-tight text-gray-900 dark:text-white sm:text-5xl md:self-end lg:text-6xl">
            {t("Hola, soy", "Hi, I'm")}{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-cyan-300">Abraham</span>
          </motion.h3>

          <motion.div {...rise(0.16)} className="col-span-2 space-y-4 text-base leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg md:col-span-1 md:self-start">
            <p className="text-pretty text-xl font-semibold leading-snug tracking-tight text-gray-900 dark:text-white sm:text-2xl">
              {t(
                "Desarrollador full stack de Aguascalientes, México. Me gusta transformar ideas en software y llevar cada proyecto desde el concepto inicial hasta verlo funcionando en producción.",
                "Full stack developer from Aguascalientes, Mexico. I like turning ideas into software and taking each project from the initial concept to running in production."
              )}
            </p>
            {lang === "en" ? (
              <>
                <p>I founded <Key>Softnext</Key>, a development studio where I build <Key>business systems, online stores and integrations</Key> for real clients. I take part in the whole process: understanding what the business needs, designing the solution, and developing, deploying and maintaining the software.</p>
                <p>In December 2026 I completed my degree in <Key>Computer Systems Engineering</Key> at Universidad Autónoma de Aguascalientes, with a 9.65/10 GPA and <Key>Outstanding Performance in the EGEL-CENEVAL</Key> national exam. In 2025 I did an academic exchange at the <Key>University of Granada, Spain</Key>.</p>
              </>
            ) : (
              <>
                <p>Fundé <Key>Softnext</Key>, un estudio de desarrollo desde el que construyo <Key>sistemas empresariales, tiendas en línea e integraciones</Key> para clientes reales. Participo en todo el proceso: entender lo que necesita el negocio, diseñar la solución, y desarrollar, desplegar y mantener el software.</p>
                <p>En diciembre de 2026 concluí <Key>Ingeniería en Sistemas Computacionales</Key> en la Universidad Autónoma de Aguascalientes, con promedio de 9.65 y <Key>Desempeño Sobresaliente en el EGEL-CENEVAL</Key>. En 2025 realicé un intercambio académico en la <Key>Universidad de Granada, España</Key>.</p>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

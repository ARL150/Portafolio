"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GraduationCap, MapPin, Plane, Rocket } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";

export default function About() {
  const { t } = useLang();
  // `at`: dónde flota cada uno sobre la orilla de la foto en pantallas grandes, sin tapar la cara
  const highlights = [
    { icon: GraduationCap, color: "from-indigo-500 to-blue-600", title: t("Ingeniería terminada", "Engineering degree"), text: "UAA", at: "md:-left-3 md:top-5 lg:-left-10" },
    { icon: Plane, color: "from-emerald-500 to-teal-600", title: t("Intercambio en España", "Exchange in Spain"), text: t("U. de Granada", "U. of Granada"), at: "md:-right-3 md:bottom-28 lg:-right-10" },
    { icon: Rocket, color: "from-amber-500 to-orange-600", title: t("Fundador", "Founder"), text: "Softnext", at: "md:-left-3 md:bottom-12 lg:-left-10" },
    { icon: MapPin, color: "from-cyan-500 to-sky-600", title: "Aguascalientes", text: "México", at: "md:-right-3 md:bottom-4 lg:-right-10 lg:bottom-auto lg:top-5" },
  ];
  return (
    <section id="sobre-mi" aria-label={t("Sobre mí", "About me")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          title={t("Sobre mí", "About me")}
          subtitle={t("Un poco de contexto sobre quién soy y qué me mueve", "A bit of context on who I am and what drives me")}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12 md:items-center">
          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative mx-auto flex w-full items-center gap-4 min-[375px]:gap-5 md:max-w-sm"
          >
            <motion.div
              whileHover={{ scale: 1.04, rotate: 1 }}
              transition={{ type: "spring", stiffness: 280 }}
              className="relative aspect-square w-28 shrink-0 min-[375px]:w-36 overflow-hidden rounded-3xl md:aspect-[4/5] md:w-full bg-gradient-to-b from-indigo-100 to-cyan-200 shadow-2xl shadow-indigo-950/15 ring-1 ring-gray-200 dark:ring-white/10 md:max-w-sm"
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
            <ul className="min-w-0 space-y-3 md:contents">
              {highlights.map(({ icon: Icon, color, title, text, at }, i) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + i * 0.12, type: "spring", stiffness: 260, damping: 20 }}
                  className={`flex items-center gap-2.5 md:absolute md:rounded-2xl md:bg-white md:py-2 md:pl-2 md:pr-4 md:shadow-xl md:shadow-indigo-950/15 md:ring-1 md:ring-gray-200 dark:md:bg-gray-900 dark:md:ring-white/10 ${at}`}
                >
                  <span aria-hidden="true" className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${color}`}><Icon size={18} /></span>
                  <span className="min-w-0 text-[13px] leading-tight text-gray-600 dark:text-gray-400">
                    <span className="block font-bold text-gray-900 dark:text-white">{title}</span>
                    {text}
                  </span>
                </motion.li>
              ))}
            </ul>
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
                "Soy Abraham Robledo, desarrollador de software full stack de Aguascalientes, México. A través de Softnext y de proyectos independientes construyo sistemas empresariales, tiendas en línea e integraciones para clientes reales, desde los requerimientos hasta el despliegue y el mantenimiento.",
                "I'm Abraham Robledo, a full stack software developer from Aguascalientes, Mexico. Through Softnext and independent projects I build business systems, online stores and integrations for real clients, from requirements to deployment and maintenance."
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}

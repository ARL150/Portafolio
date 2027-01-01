"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";

export default function About() {
  const { t } = useLang();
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

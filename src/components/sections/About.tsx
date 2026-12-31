"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GraduationCap, MapPin, Plane, Rocket, Search, Sparkles } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { useLang } from "@/lib/i18n";

const pop = (i: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

const tile = "group relative overflow-hidden rounded-3xl p-4 sm:p-6";
const mark = "pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 opacity-15 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 sm:h-32 sm:w-32";

/** Mosaico: cada pieza cuenta una sola cosa. En celular, foto y nombre arriba y lo demás en pares. */
export default function About() {
  const { t } = useLang();
  const facts = [
    {
      icon: GraduationCap,
      color: "from-indigo-600 to-blue-700",
      title: t("Ingeniería en Sistemas", "Systems engineering"),
      text: t("UAA, dic. 2026. Promedio 9.65 y EGEL Sobresaliente.", "UAA, Dec. 2026. GPA 9.65/10 and Outstanding on the EGEL exam."),
    },
    {
      icon: Plane,
      color: "from-emerald-600 to-teal-700",
      title: t("Estudié en España", "Studied in Spain"),
      text: t("Intercambio en la Universidad de Granada en 2025.", "Exchange at the University of Granada in 2025."),
    },
    {
      icon: Rocket,
      color: "from-orange-600 to-red-700",
      title: t("Fundé Softnext", "Founded Softnext"),
      text: t("Mi estudio de software, con clientes reales en México.", "My software studio, with real clients in Mexico."),
    },
    {
      icon: Search,
      color: "from-cyan-700 to-sky-700",
      title: t("Lo que busco", "What I'm looking for"),
      text: t("Un puesto full stack, remoto o híbrido, donde seguir creciendo.", "A full stack role, remote or hybrid, where I can keep growing."),
    },
  ];

  return (
    <section id="sobre-mi" aria-label={t("Sobre mí", "About me")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle title={t("Sobre mí", "About me")} subtitle={t("Quién soy, de dónde vengo y qué busco", "Who I am, where I come from and what I'm looking for")} />

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
          {/* Foto */}
          <motion.div {...pop(0)} className="group relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-b from-indigo-100 to-cyan-200 ring-1 ring-gray-200 dark:ring-white/10 sm:col-span-2 sm:aspect-[4/3] lg:row-span-2 lg:aspect-auto">
            <Image
              src="/images/profile.jpg"
              alt={t("Foto de Abraham Robledo", "Photo of Abraham Robledo")}
              fill
              className="object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(min-width: 1024px) 568px, (min-width: 640px) 100vw, 50vw"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-[38%] bg-gradient-to-t from-gray-950/90 via-gray-950/60 to-transparent sm:block" />
            <div className="absolute inset-x-0 bottom-0 hidden p-7 text-white sm:block">
              <h3 className="text-4xl font-extrabold tracking-tight">Abraham Robledo</h3>
              <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-medium text-gray-100">
                Full Stack Developer
                <span className="flex items-center gap-1"><MapPin size={15} aria-hidden="true" />Aguascalientes, México</span>
              </p>
            </div>
          </motion.div>

          {/* Nombre, al lado de la foto (solo celular; en grande va sobre ella) */}
          <motion.div {...pop(0)} className="flex flex-col justify-center pl-2 sm:hidden">
            <h3 className="text-[1.7rem] font-extrabold leading-[1.05] tracking-tight text-gray-900 dark:text-white">Abraham Robledo</h3>
            <p className="mt-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300">Full Stack Developer</p>
            <p className="mt-1 flex items-start gap-1 text-sm text-gray-600 dark:text-gray-400"><MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0" />Aguascalientes, México</p>
          </motion.div>

          {facts.map(({ icon: Icon, color, title, text }, i) => (
            <motion.div key={title} {...pop(i + 1)} className={`${tile} flex flex-col bg-gradient-to-br text-white lg:min-h-56 ${color}`}>
              <Icon aria-hidden="true" strokeWidth={1} className={mark} />
              <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/25 sm:h-12 sm:w-12"><Icon size={22} /></span>
              <h3 className="relative mt-3 text-base font-extrabold leading-tight tracking-tight sm:mt-auto sm:pt-6 sm:text-xl">{title}</h3>
              <p className="relative mt-1.5 text-[13px] leading-snug sm:text-[15px]">{text}</p>
            </motion.div>
          ))}

          {/* En una frase */}
          <motion.div {...pop(5)} className={`${tile} col-span-2 hidden gap-4 border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900 sm:flex sm:items-center lg:col-span-4`}>
            <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white"><Sparkles size={22} /></span>
            <p className="leading-relaxed text-gray-700 dark:text-gray-300 sm:text-lg">
              {t(
                "Hago sistemas empresariales, tiendas en línea e integraciones de principio a fin. Me interesan la arquitectura web, las bases de datos, la nube y automatizar lo que todavía se hace a mano.",
                "I build business systems, online stores and integrations from start to finish. I'm interested in web architecture, databases, the cloud and automating what is still done by hand."
              )}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

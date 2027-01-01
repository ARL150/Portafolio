"use client";

import { motion, useMotionTemplate, useMotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, ArrowRight, Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";
import FloatingIcons from "@/components/ui/FloatingIcons";
import Magnetic from "@/components/ui/Magnetic";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";
import { cvFiles } from "@/lib/site";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

// Sin opacity: 0, para que el texto se vea desde el primer pintado
const item = {
  hidden: { y: 20 },
  show: { y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

const socialLinks = [
  { href: "https://github.com/ARL150",                        label: "GitHub",             icon: <GitHubIcon size={20} /> },
  { href: "https://linkedin.com/in/abraham-robledo-82a750271", label: "LinkedIn",           icon: <LinkedInIcon size={20} /> },
  { href: "mailto:abrahamrobledo0402@gmail.com",              label: tx("Correo electrónico", "Email"),  icon: <Mail size={20} /> },
];

/* Partículas con posiciones fijas (sin Math.random para evitar mismatch SSR) */
const particles = [
  { top: "18%",  left: "8%",   size: 5,  dur: 6,  delay: 0   },
  { top: "72%",  left: "85%",  size: 8,  dur: 8,  delay: 1   },
  { top: "35%",  left: "92%",  size: 4,  dur: 5,  delay: 2   },
  { top: "80%",  left: "12%",  size: 6,  dur: 7,  delay: 0.5 },
  { top: "55%",  left: "50%",  size: 3,  dur: 9,  delay: 3   },
  { top: "10%",  left: "65%",  size: 5,  dur: 6,  delay: 1.5 },
  { top: "90%",  left: "40%",  size: 4,  dur: 8,  delay: 2.5 },
  { top: "25%",  left: "30%",  size: 3,  dur: 5,  delay: 4   },
];

export default function Hero() {
  const { t } = useLang();
  const mx = useMotionValue(-500);
  const my = useMotionValue(-500);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(96,165,250,0.16), transparent 70%)`;

  // Parallax: el contenido sube más lento que el scroll y se desvanece
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 500], [0, 80]);
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0.2]);

  return (
    <section
      id="inicio"
      aria-label={t("Presentación", "Introduction")}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      className="relative flex min-h-screen flex-col items-center px-4 pt-24 text-center sm:px-6"
    >
      {/* Fondo: manchas + partículas */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div className="absolute inset-0 hidden md:block" style={{ background: glow }} />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-indigo-200/60 blur-3xl dark:bg-indigo-900/30 sm:h-[700px] sm:w-[700px]"
        />
        <motion.div
          animate={{ scale: [1, 1.07, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-10 right-1/4 h-[350px] w-[350px] rounded-full bg-cyan-200/50 blur-3xl dark:bg-cyan-900/20 sm:h-[450px] sm:w-[450px]"
        />

        {/* Partículas flotantes */}
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-indigo-400/20 dark:bg-indigo-400/10"
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            animate={{ y: [0, -18, 0], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: p.dur, repeat: Infinity, ease: "easeInOut", delay: p.delay }}
          />
        ))}
      </div>

      <FloatingIcons />

      {/* Contenido */}
      <motion.div className="flex flex-1 items-center justify-center pb-16" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="w-full max-w-3xl"
        >
          {/* Badge disponibilidad */}
          <motion.div variants={item} className="mb-6 flex justify-center">
            <StatusBadge />
          </motion.div>

          {/* Nombre con gradiente animado */}
          <motion.h1
            variants={item}
            className="mb-4 text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-6xl lg:text-7xl"
          >
            Abraham{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 dark:from-indigo-400 dark:via-sky-400 dark:to-cyan-300 bg-clip-text text-transparent bg-[length:200%] animate-gradient">
                Robledo
              </span>
            </span>
          </motion.h1>

          <motion.h2
            variants={item}
            className="mb-4 text-base font-semibold text-gray-500 dark:text-gray-400 sm:mb-6 sm:text-xl"
          >
            Software Developer · Full Stack Engineer
          </motion.h2>

          <motion.p variants={item} className="mx-auto mb-4 max-w-2xl text-balance text-lg font-semibold leading-snug tracking-tight text-gray-900 dark:text-white sm:text-2xl">
            {t(
              "Diseño y desarrollo software a medida, sistemas empresariales y soluciones digitales que transforman procesos de negocio.",
              "I design and build custom software, business systems and digital solutions that transform business processes."
            )}
          </motion.p>

          <motion.p variants={item} className="mx-auto mb-4 max-w-2xl text-pretty text-[15px] leading-relaxed text-gray-600 dark:text-gray-400 sm:text-lg">
            {t(
              "Egresado de Ingeniería en Sistemas Computacionales de la Universidad Autónoma de Aguascalientes, con más de dos años desarrollando soluciones para clientes en México.",
              "Computer Systems Engineering graduate from Universidad Autónoma de Aguascalientes, with more than two years building solutions for clients in Mexico."
            )}{" "}
            <span className="hidden sm:inline">
              {t(
                "Especializado en desarrollo full stack, integraciones, automatización de procesos y despliegues en la nube.",
                "Specialized in full stack development, integrations, process automation and cloud deployments."
              )}
            </span>
          </motion.p>

          <motion.p variants={item} className="mb-7 text-balance text-sm font-semibold text-indigo-600 dark:text-indigo-400 sm:mb-9 sm:text-base">
            {t("Promedio académico: 9.65 · Desempeño Sobresaliente EGEL-CENEVAL", "GPA: 9.65/10 · Outstanding Performance, EGEL-CENEVAL")}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-col items-center gap-3">
            {/* Fila principal */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <Button href="#proyectos" size="lg">
                  {t("Ver proyectos", "View projects")}
                </Button>
              </Magnetic>

              {/* CV — botón outline con ícono */}
              <Magnetic>
              <a
                href={t(...cvFiles)}
                download
                aria-label={t("Descargar CV en PDF", "Download résumé as PDF")}
                className="group inline-flex items-center gap-2 rounded-lg border-2 border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition-all hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-indigo-400 dark:text-indigo-400 dark:hover:bg-indigo-500 dark:hover:text-white"
              >
                <Download size={15} className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
                {t("Descargar CV", "Download résumé")}
              </a>
              </Magnetic>
            </div>

            {/* Contacto sutil debajo */}
            <a
              href="#contacto"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              {t("o escríbeme directamente", "or write to me directly")}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </motion.div>

          {/* Redes sociales */}
          <motion.div
            variants={item}
            className="mt-10 flex items-center justify-center gap-6"
            role="group"
            aria-label={t("Redes sociales", "Social links")}
          >
            {socialLinks.map(({ href, label, icon }) => (
              <motion.a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={t(label)}
                whileHover={{ scale: 1.25, y: -3 }}
                whileTap={{ scale: 0.9 }}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 shadow-sm transition-colors hover:border-indigo-500 hover:bg-indigo-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-indigo-400 dark:hover:bg-indigo-500"
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Flecha */}
      <motion.div
        aria-hidden="true"
        className="hidden pb-8 pt-2 [@media(min-height:800px)]:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <ArrowDown className="text-indigo-500 dark:text-indigo-400" size={24} />
      </motion.div>
    </section>
  );
}

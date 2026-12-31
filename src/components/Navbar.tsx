"use client";

import { useCallback, useState, useEffect } from "react";
import { Download, MessageCircle, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import MobileMenu from "@/components/MobileMenu";
import Wordmark from "@/components/ui/Wordmark";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { cvFiles, githubUrl, linkedinUrl, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";
import { useMounted } from "@/lib/useMounted";

const links = [
  { label: tx("Inicio", "Home"),      href: "#inicio", mobileOnly: true },
  { label: tx("Sobre mí", "About"),    href: "#sobre-mi" },
  { label: tx("Proyectos", "Projects"),   href: "#proyectos" },
  { label: tx("Experiencia", "Experience"), href: "#experiencia" },
  { label: tx("Certificaciones", "Certifications"), href: "#certificaciones" },
  { label: tx("Habilidades", "Skills"), href: "#habilidades" },
  { label: tx("Qué aporto", "What I bring"),  href: "#servicios", wideOnly: true },
  { label: tx("Educación", "Education"),        href: "#educacion" },
  { label: tx("Contacto", "Contact"),        href: "#contacto" },
];

const socials = [
  { label: "GitHub", href: githubUrl, icon: <GitHubIcon size={17} />, hover: "hover:bg-gray-900 dark:hover:bg-white dark:hover:text-gray-900" },
  { label: "LinkedIn", href: linkedinUrl, icon: <LinkedInIcon size={17} />, hover: "hover:bg-[#0a66c2]" },
  { label: "WhatsApp", href: whatsappUrl, icon: <MessageCircle size={17} aria-hidden="true" />, hover: "hover:bg-[#128c4a]" },
];

export default function Navbar() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const [active, setActive] = useState("#inicio");
  // Pastilla de hover: una sola que se mueve entre enlaces; "jump" evita que se deslice desde lejos al entrar
  const [hover, setHover] = useState({ href: "", x: 0, width: 0, jump: true });
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // la página puede abrirse ya en una sección (#proyectos)
    window.addEventListener("scroll", onScroll);

    // Scroll-spy: resalta el link de la sección visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const id = `#${e.target.id}`;
          // Al salir de una sección se apaga su enlace, aunque la siguiente no esté en el menú
          setActive((cur) => (e.isIntersecting ? id : cur === id ? "" : cur));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Skip to content — accesibilidad */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-white focus:outline-none"
      >
        {t("Ir al contenido principal", "Skip to main content")}
      </a>

      <header
        role="banner"
        className={cn(
          "fixed inset-x-0 top-0 px-3 pt-3 sm:px-6",
          open ? "z-[80] [@media(max-height:760px)]:bg-white dark:[@media(max-height:760px)]:bg-gray-950" : "z-50"
        )}
      >
        <nav
          aria-label={t("Navegación principal", "Main navigation")}
          className={cn(
            "relative mx-auto flex items-center justify-between rounded-2xl border py-2 pl-4 pr-2 transition-all duration-500 ease-out",
            scrolled && !open
              ? "max-w-[76rem] border-gray-200 bg-white/85 shadow-lg shadow-indigo-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/85 dark:shadow-black/40"
              : "max-w-7xl border-transparent"
          )}
        >
          {/* Filo de luz en la base de la cápsula */}
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-x-8 -bottom-px h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent transition-opacity duration-500",
              scrolled && !open ? "opacity-100" : "opacity-0"
            )}
          />

          {/* Logo */}
          <motion.a
            href="#inicio"
            onClick={closeMenu}
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center text-gray-900 dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 rounded"
            aria-label={t("Abraham Robledo, inicio", "Abraham Robledo, home")}
          >
            <Wordmark className="h-6 w-auto" />
          </motion.a>

          {/* Links desktop */}
          <motion.ul
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onMouseLeave={() => setHover((h) => ({ ...h, href: "" }))}
            className="relative hidden items-center gap-0.5 lg:flex"
            role="list"
          >
            <motion.li
              aria-hidden="true"
              initial={false}
              animate={{ x: hover.x, width: hover.width, opacity: hover.href && hover.href !== active ? 1 : 0 }}
              transition={{
                default: hover.jump ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 38 },
                opacity: { duration: 0.18 },
              }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-indigo-100 dark:bg-indigo-500/25"
            />
            {links.filter((l) => !l.mobileOnly).map((link, i) => (
              <motion.li
                key={link.href}
                className={link.wideOnly ? "hidden min-[1180px]:block" : undefined}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              >
                <a
                  href={link.href}
                  onMouseEnter={(e) => {
                    const { offsetWidth: width, offsetParent } = e.currentTarget;
                    const x = e.currentTarget.getBoundingClientRect().left - (offsetParent?.closest("ul")?.getBoundingClientRect().left ?? 0);
                    setHover((h) => ({ href: link.href, x, width, jump: !h.href }));
                  }}
                  aria-current={active === link.href ? "true" : undefined}
                  className={cn(
                    "group relative block rounded-full px-2 py-2 text-sm xl:px-2.5 font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    // Las palabras en inglés son más cortas: más aire para que la barra se vea igual de llena
                    lang === "en" && "min-[1180px]:px-[0.9rem] xl:px-4",
                    active === link.href
                      ? "text-white"
                      : "text-gray-600 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-white"
                  )}
                >
                  <span className="relative z-10">{t(link.label)}</span>
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-700 shadow-md shadow-indigo-600/30"
                    />
                  )}
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Controles derecha */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-1.5"
          >
            <ul role="list" aria-label={t("Redes sociales", "Social links")} className="mr-1 hidden items-center gap-0.5 border-r border-gray-200 pr-2 dark:border-white/15 min-[1180px]:flex">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl text-gray-600 transition-all duration-200 hover:-translate-y-0.5 hover:text-white hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-300",
                      s.hover
                    )}
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>

            {/* Selector de idioma: conserva la sección en la que está la persona */}
            <a
              href={`${lang === "es" ? "/en" : "/"}${active && active !== "#inicio" ? active : ""}`}
              hrefLang={lang === "es" ? "en" : "es"}
              lang={lang === "es" ? "en" : "es"}
              aria-label={lang === "es" ? "EN, switch to English" : "ES, cambiar a español"}
              title={lang === "es" ? "English" : "Español"}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-gray-600 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-700 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-300 dark:hover:bg-indigo-500/25 dark:hover:text-white"
            >
              {lang === "es" ? "EN" : "ES"}
            </a>

            {mounted && (
              <button
                onClick={() => {
                  const root = document.documentElement;
                  root.classList.add("theme-transition");
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setTimeout(() => root.classList.remove("theme-transition"), 600);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-700 active:scale-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-400 dark:hover:bg-indigo-500/25 dark:hover:text-white"
                aria-label={resolvedTheme === "dark" ? t("Cambiar a modo claro", "Switch to light mode") : t("Cambiar a modo oscuro", "Switch to dark mode")}
              >
                {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <a
              href={t(...cvFiles)}
              className="group hidden h-10 items-center gap-2 rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-600/40 active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-white dark:text-gray-900 dark:hover:bg-indigo-500 dark:hover:text-white lg:inline-flex"
              aria-label={t("Descargar CV en PDF", "Download résumé as PDF")}
            >
              <Download size={15} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              CV
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-900 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white dark:hover:bg-gray-800 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Cerrar menú", "Close menu") : t("Abrir menú", "Open menu")}
            >
              {/* Las dos líneas se cruzan para formar la X */}
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span className={cn("absolute left-0 h-0.5 w-6 rounded-full bg-current transition-all duration-300", open ? "top-[5px] rotate-45" : "top-0")} />
                <span className={cn("absolute right-0 h-0.5 rounded-full bg-current transition-all duration-300", open ? "top-[5px] w-6 -rotate-45" : "top-2.5 w-4")} />
              </span>
            </button>
          </motion.div>
        </nav>

      </header>

      <AnimatePresence>
        {open && <MobileMenu links={links} active={active} onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}

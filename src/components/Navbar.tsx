"use client";

import { useCallback, useState, useEffect } from "react";
import { Download, MessageCircle, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import MobileMenu from "@/components/MobileMenu";
import Wordmark from "@/components/ui/Wordmark";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { githubUrl, linkedinUrl, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [
  { label: "Inicio",      href: "#inicio", mobileOnly: true },
  { label: "Sobre mí",    href: "#sobre-mi" },
  { label: "Qué aporto",  href: "#servicios" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Proyectos",   href: "#proyectos" },
  { label: "Experiencia", href: "#experiencia" },
  { label: "Educación",        href: "#educacion" },
  { label: "Certificaciones", href: "#certificaciones", wideOnly: true },
  { label: "Contacto",        href: "#contacto" },
];

const socials = [
  { label: "GitHub", href: githubUrl, icon: <GitHubIcon size={17} />, hover: "hover:bg-gray-900 dark:hover:bg-white dark:hover:text-gray-900" },
  { label: "LinkedIn", href: linkedinUrl, icon: <LinkedInIcon size={17} />, hover: "hover:bg-[#0a66c2]" },
  { label: "WhatsApp", href: whatsappUrl, icon: <MessageCircle size={17} aria-hidden="true" />, hover: "hover:bg-[#128c4a]" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [hovered, setHovered] = useState<string | null>(null);
  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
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
        Ir al contenido principal
      </a>

      <header
        role="banner"
        className={cn(
          "fixed inset-x-0 top-0 px-3 pt-3 sm:px-6",
          open ? "z-[80] bg-white dark:bg-gray-950" : "z-50"
        )}
      >
        <nav
          aria-label="Navegación principal"
          className={cn(
            "relative mx-auto flex items-center justify-between rounded-2xl border py-2 pl-4 pr-2 transition-all duration-500 ease-out",
            scrolled && !open
              ? "max-w-6xl border-gray-200 bg-white/85 shadow-lg shadow-indigo-950/10 backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/85 dark:shadow-black/40"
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
            aria-label="Abraham Robledo — Inicio"
          >
            <Wordmark className="h-6 w-auto" />
          </motion.a>

          {/* Links desktop */}
          <motion.ul
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onMouseLeave={() => setHovered(null)}
            className="hidden items-center gap-0.5 lg:flex"
            role="list"
          >
            {links.filter((l) => !l.mobileOnly).map((link, i) => (
              <motion.li
                key={link.href}
                className={link.wideOnly ? "hidden min-[1160px]:block" : undefined}
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              >
                <a
                  href={link.href}
                  onMouseEnter={() => setHovered(link.href)}
                  aria-current={active === link.href ? "true" : undefined}
                  className={cn(
                    "group relative block rounded-full px-2.5 py-2 text-sm font-medium transition-colors hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:text-white",
                    active === link.href
                      ? "text-white hover:text-white"
                      : "text-gray-600 dark:text-gray-300"
                  )}
                >
                  <AnimatePresence>
                    {hovered === link.href && active !== link.href && (
                      <motion.span
                        layoutId="nav-hover"
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute inset-0 rounded-full bg-gray-900/[0.07] dark:bg-white/10"
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{link.label}</span>
                  {active === link.href && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-md shadow-indigo-600/30"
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
            <ul role="list" aria-label="Redes sociales" className="mr-1 hidden items-center gap-0.5 border-r border-gray-200 pr-2 dark:border-white/15 min-[1160px]:flex">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-xl text-gray-600 transition-all duration-200 hover:-translate-y-0.5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-300",
                      s.hover
                    )}
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>

            {mounted && (
              <button
                onClick={() => {
                  const root = document.documentElement;
                  root.classList.add("theme-transition");
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setTimeout(() => root.classList.remove("theme-transition"), 600);
                }}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
                aria-label={resolvedTheme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
              >
                {resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <a
              href="/cv.pdf"
              className="hidden h-10 items-center gap-2 rounded-xl bg-gray-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-white dark:text-gray-900 dark:hover:bg-indigo-400 lg:inline-flex"
              aria-label="Descargar CV en PDF"
            >
              <Download size={15} aria-hidden="true" />
              CV
            </a>

            <button
              onClick={() => setOpen(!open)}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-900 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white dark:hover:bg-gray-800 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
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

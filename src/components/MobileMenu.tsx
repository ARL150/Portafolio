"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Download, FolderKanban, GraduationCap, Home, Layers, Mail, MessageCircle, Sparkles, UserRound, type LucideIcon } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { cvFiles, githubUrl, linkedinUrl, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { Text } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

interface Props {
  links: { label: Text; href: string }[];
  active: string;
  onClose: () => void;
}

const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const icons: Record<string, LucideIcon> = {
  "#inicio": Home,
  "#sobre-mi": UserRound,
  "#servicios": Sparkles,
  "#habilidades": Layers,
  "#proyectos": FolderKanban,
  "#experiencia": Briefcase,
  "#educacion": GraduationCap,
  "#certificaciones": Award,
  "#contacto": Mail,
};

/** Menú móvil a pantalla completa. Se monta solo mientras está abierto. */
export default function MobileMenu({ links, active, onClose }: Props) {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;

    // Todo lo demás queda inactivo para teclado y lectores de pantalla, menos la barra con el botón de cerrar
    const others = Array.from(menu.parentElement?.children ?? []).filter(
      (el) => el !== menu && el.tagName !== "HEADER" && !el.hasAttribute("inert")
    );
    others.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const desktop = window.matchMedia("(min-width: 1024px)");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onClose);

    return () => {
      others.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onClose);
    };
  }, [onClose]);

  const socials = [
    { label: "WhatsApp", href: whatsappUrl, icon: <MessageCircle size={20} aria-hidden="true" /> },
    { label: "LinkedIn", href: linkedinUrl, icon: <LinkedInIcon size={20} /> },
    { label: "GitHub", href: githubUrl, icon: <GitHubIcon size={20} /> },
  ];

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      // Se abre como un círculo que nace del botón de hamburguesa
      initial={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
      animate={{ clipPath: "circle(150% at calc(100% - 2.6rem) 2.6rem)" }}
      exit={{ clipPath: "circle(0% at calc(100% - 2.6rem) 2.6rem)" }}
      transition={{ duration: reduced ? 0 : 0.5, ease }}
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-white px-5 pb-6 pt-20 dark:bg-gray-950 lg:hidden"
    >
      {/* Luces de fondo */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_40%_at_100%_0%,rgba(99,102,241,0.18),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(168,85,247,0.16),transparent)] dark:bg-[radial-gradient(60%_40%_at_100%_0%,rgba(99,102,241,0.35),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(168,85,247,0.28),transparent)]" />

      <nav aria-label={t("Menú móvil", "Mobile menu")} className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <ul role="list" className="grid gap-1">
          {links.map((link, i) => {
            const current = active === link.href;
            const Icon = icons[link.href] ?? ArrowRight;
            return (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 + i * 0.04, ease }}
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "group flex items-center gap-4 rounded-2xl px-3 py-1.5 text-xl font-bold tracking-tight transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    current
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/30"
                      : "text-gray-900 hover:bg-indigo-50 active:bg-indigo-100 dark:text-white dark:hover:bg-white/5 dark:active:bg-white/10"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
                      current ? "bg-white/20 text-white" : "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300"
                    )}
                  >
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="flex-1">{t(link.label)}</span>
                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className={cn("transition-transform duration-200 group-hover:translate-x-1", current ? "text-white" : "text-gray-400 dark:text-gray-500")}
                  />
                </a>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.45, ease }}
        className="mx-auto mt-5 flex w-full max-w-md items-center gap-2.5 border-t border-gray-200 pt-5 dark:border-white/10"
      >
        <a
          href={t(...cvFiles)}
          download
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-gray-900 font-semibold text-white transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-white dark:text-gray-900"
        >
          <Download size={17} aria-hidden="true" />
          {t("Descargar CV", "Résumé")}
        </a>
        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gray-200 bg-white text-gray-900 transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            {s.icon}
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
}

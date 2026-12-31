"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Briefcase, Download, FolderKanban, GraduationCap, Layers, Mail, MessageCircle, Sparkles, UserRound, type LucideIcon } from "lucide-react";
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

/** Cada sección con su ícono y su color */
const tiles: Record<string, { icon: LucideIcon; color: string }> = {
  "#sobre-mi": { icon: UserRound, color: "from-indigo-500 to-indigo-600" },
  "#proyectos": { icon: FolderKanban, color: "from-emerald-500 to-teal-600" },
  "#experiencia": { icon: Briefcase, color: "from-amber-500 to-orange-600" },
  "#certificaciones": { icon: Award, color: "from-rose-500 to-red-600" },
  "#habilidades": { icon: Layers, color: "from-cyan-500 to-sky-600" },
  "#servicios": { icon: Sparkles, color: "from-orange-500 to-red-500" },
  "#educacion": { icon: GraduationCap, color: "from-teal-500 to-emerald-600" },
  "#contacto": { icon: Mail, color: "from-sky-500 to-indigo-600" },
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
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(60%_40%_at_100%_0%,rgba(59,130,246,0.18),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(6,182,212,0.16),transparent)] dark:bg-[radial-gradient(60%_40%_at_100%_0%,rgba(59,130,246,0.35),transparent),radial-gradient(60%_40%_at_0%_100%,rgba(6,182,212,0.28),transparent)]" />

      <nav aria-label={t("Menú móvil", "Mobile menu")} className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <ul role="list" className="grid grid-cols-2 gap-3">
          {links.filter((l) => l.href !== "#inicio").map((link, i) => {
            const current = active === link.href;
            const { icon: Icon, color } = tiles[link.href];
            return (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.04, ease }}
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "flex h-full min-h-24 flex-col justify-between gap-3 rounded-3xl border p-4 transition-transform duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    current
                      ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-500/15"
                      : "border-gray-200 bg-white/80 dark:border-white/10 dark:bg-white/5"
                  )}
                >
                  <span aria-hidden="true" className={cn("flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md", color)}>
                    <Icon size={19} />
                  </span>
                  <span className="font-bold tracking-tight text-gray-900 max-[359px]:text-sm dark:text-white">{t(link.label)}</span>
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

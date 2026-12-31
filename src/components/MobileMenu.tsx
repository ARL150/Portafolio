"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, MessageCircle } from "lucide-react";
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

/** Menú móvil a pantalla completa. Se monta solo mientras está abierto. */
export default function MobileMenu({ links, active, onClose }: Props) {
  const { t } = useLang();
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

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[70] flex flex-col overflow-y-auto overscroll-contain bg-white px-6 pb-6 pt-20 dark:bg-gray-950 lg:hidden"
    >
      <nav aria-label={t("Menú móvil", "Mobile menu")} className="flex flex-1 flex-col justify-center">
        <ul role="list">
          {links.map((link, i) => {
            const current = active === link.href;
            return (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.04 + i * 0.035, ease }}
              >
                <a
                  href={link.href}
                  onClick={onClose}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-1.5 text-2xl font-bold tracking-tight transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500",
                    current
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                      : "text-gray-900 active:bg-gray-100 dark:text-white dark:active:bg-gray-900"
                  )}
                >
                  {t(link.label)}
                  {current && <ArrowRight size={20} aria-hidden="true" />}
                </a>
              </motion.li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3, ease }}
        className="mt-6 grid grid-cols-2 gap-3"
      >
        <a
          href={t(...cvFiles)}
          download
          className="flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-indigo-600 font-semibold text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
        >
          <Download size={17} aria-hidden="true" />
          {t("Mi CV", "Résumé")}
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 font-semibold text-white"
        >
          <MessageCircle size={17} aria-hidden="true" />
          WhatsApp
        </a>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gray-100 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white"
        >
          <GitHubIcon size={17} />
          GitHub
        </a>
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gray-100 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white"
        >
          <LinkedInIcon size={17} />
          LinkedIn
        </a>
      </motion.div>
    </motion.div>
  );
}

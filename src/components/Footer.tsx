"use client";

import { Mail, MessageCircle } from "lucide-react";
import Wordmark from "@/components/ui/Wordmark";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { cvFiles, githubUrl, linkedinUrl, whatsappUrl } from "@/lib/site";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const links = [
  { href: "#proyectos", label: tx("Proyectos", "Projects") },
  { href: "#experiencia", label: tx("Experiencia", "Experience") },
  { href: "#certificaciones", label: tx("Certificaciones", "Certifications") },
  { href: "#contacto", label: tx("Contacto", "Contact") },
];

const socials = [
  { href: whatsappUrl, label: "WhatsApp", icon: <MessageCircle size={18} aria-hidden="true" /> },
  { href: linkedinUrl, label: "LinkedIn", icon: <LinkedInIcon size={18} /> },
  { href: githubUrl, label: "GitHub", icon: <GitHubIcon size={18} /> },
  { href: "mailto:abrahamrobledo0402@gmail.com", label: tx("Correo electrónico", "Email"), icon: <Mail size={18} aria-hidden="true" /> },
];

const linkClass = "inline-flex items-center rounded text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-400 dark:hover:text-white";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer role="contentinfo" className="border-t border-gray-200 bg-white px-6 pb-28 pt-10 dark:border-gray-800 dark:bg-gray-950 sm:pb-10 sm:pt-14">
      <div className="mx-auto max-w-6xl sm:pr-20 min-[1400px]:pr-0">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <a href="#inicio" aria-label={t("Volver al inicio", "Back to top")} className="rounded text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-white max-sm:flex max-sm:items-center">
            <Wordmark className="h-8 w-auto" />
          </a>
          <nav aria-label={t("Pie de página", "Footer")}>
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {links.map((l) => <li key={l.href}><a href={l.href} className={linkClass}>{t(l.label)}</a></li>)}
              <li><a href={t(...cvFiles)} download className={linkClass}>{t("Descargar CV", "Résumé")}</a></li>
            </ul>
          </nav>
          <ul aria-label={t("Redes sociales", "Social links")} className="flex gap-2.5">
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={t(s.label)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 text-gray-700 transition-colors hover:border-indigo-600 hover:bg-indigo-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-gray-800 dark:text-gray-300"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400 sm:text-left">
          © 2027 Abraham Robledo <span className="max-sm:hidden">· Aguascalientes, México</span>
        </p>
      </div>
    </footer>
  );
}

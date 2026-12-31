"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { tx } from "@/lib/lang";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import { useLang } from "@/lib/i18n";

const socialLinks = [
  {
    href: whatsappUrl,
    label: "WhatsApp",
    icon: <MessageCircle size={18} aria-hidden="true" />,
  },
  {
    href: "https://github.com/ARL150",
    label: "GitHub",
    icon: <GitHubIcon size={18} />,
  },
  {
    href: "https://linkedin.com/in/abraham-robledo-82a750271",
    label: "LinkedIn",
    icon: <LinkedInIcon size={18} />,
  },
  {
    href: "mailto:abrahamrobledo0402@gmail.com",
    label: tx("Correo electrónico", "Email"),
    icon: <Mail size={18} aria-hidden="true" />,
  },
];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer
      role="contentinfo"
      className="border-t border-gray-200 bg-white px-6 pb-28 pt-8 sm:pb-8 dark:border-gray-800 dark:bg-gray-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row sm:pr-36">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          © 2027 Abraham Robledo. {t("Todos los derechos reservados.", "All rights reserved.")}
        </p>

        <nav aria-label={t("Redes sociales", "Social links")}>
          <ul className="flex items-center gap-4" role="list">
            {socialLinks.map(({ href, label, icon }) => (
              <li key={href}>
                <motion.a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={t(label)}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 transition-colors hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded dark:hover:text-indigo-400"
                >
                  {icon}
                </motion.a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

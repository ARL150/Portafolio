"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";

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
    label: "Correo electrónico",
    icon: <Mail size={18} aria-hidden="true" />,
  },
];

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative overflow-hidden bg-gray-950 px-6 pb-28 pt-20 sm:pb-10"
    >
      <div aria-hidden="true" className="hero-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-80 w-[60rem] max-w-full -translate-x-1/2 rounded-full bg-indigo-600/40 blur-3xl" />

      <div className="relative mx-auto mb-14 max-w-6xl text-center">
        <p className="mb-3 text-lg text-gray-300">Gracias por llegar hasta aquí. Nos vemos en 2027.</p>
        <p className="font-display bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text pb-2 text-[clamp(2.25rem,9vw,7rem)] font-extrabold leading-none tracking-tight text-transparent">
          Abraham Robledo
        </p>
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:pr-44">
        <p className="max-w-60 text-center text-sm text-gray-400 sm:max-w-none">
          © 2027 Abraham Robledo. Todos los derechos reservados.
        </p>

        <nav aria-label="Redes sociales">
          <ul className="flex items-center gap-2" role="list">
            {socialLinks.map(({ href, label, icon }) => (
              <li key={href}>
                <motion.a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="flex h-11 w-11 items-center justify-center text-gray-300 transition-colors hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded"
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

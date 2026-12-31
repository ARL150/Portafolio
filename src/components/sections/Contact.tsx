"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, Phone, Send, CheckCircle } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/Icons";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";
import { phoneDisplay, phoneUrl, whatsappUrl } from "@/lib/site";
import { tx } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

const socialLinks = [
  {
    href: whatsappUrl,
    label: tx("Escribir por WhatsApp", "Message on WhatsApp"),
    display: tx("Escríbeme por WhatsApp", "Message me on WhatsApp"),
    icon: <MessageCircle size={18} aria-hidden="true" />,
  },
  {
    href: phoneUrl,
    label: tx(`Llamar al ${phoneDisplay}`, `Call ${phoneDisplay}`),
    display: phoneDisplay,
    icon: <Phone size={18} aria-hidden="true" />,
  },
  {
    href: "mailto:abrahamrobledo0402@gmail.com",
    label: tx("Enviar correo", "Send email"),
    display: "abrahamrobledo0402@gmail.com",
    icon: <Mail size={18} aria-hidden="true" />,
  },
  {
    href: "https://github.com/ARL150",
    label: tx("Perfil de GitHub", "GitHub profile"),
    display: "GitHub · ARL150",
    icon: <GitHubIcon size={18} />,
  },
  {
    href: "https://linkedin.com/in/abraham-robledo-82a750271",
    label: tx("Perfil de LinkedIn", "LinkedIn profile"),
    display: "LinkedIn · Abraham Robledo",
    icon: <LinkedInIcon size={18} />,
  },
];

const inputClass =
  "w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-base text-gray-900 placeholder-gray-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-700 dark:bg-gray-950 dark:text-white dark:placeholder-gray-500";

export default function Contact() {
  const { lang, t } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form)), lang };
    const post = (url: string) =>
      fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    setStatus("sending");

    try {
      let res = await post("/api/contact");
      // Respaldo: si el envío propio no está disponible, el mensaje sale por Formspree y no se pierde
      if (res.status >= 500) res = await post("https://formspree.io/f/xwlpvvgl");
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  return (
    <section id="contacto" aria-label={t("Contacto", "Contact")} className="px-4 py-12 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionTitle
          title={t("Contacto", "Contact")}
          subtitle={t("¿Buscas un desarrollador para tu equipo? Escríbeme.", "Looking for a developer for your team? Write to me.")}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl shadow-indigo-950/5 dark:border-gray-800 dark:bg-gray-900 md:grid-cols-[2fr_3fr]"
        >
          {/* Info */}
          <div className="flex flex-col bg-gradient-to-br from-indigo-600 to-indigo-900 p-5 text-white sm:p-8">
            <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{t("Hablemos", "Let's talk")}</h3>
            <p className="mt-2 leading-relaxed text-indigo-50 sm:mt-3">
              {t(
                "Busco un puesto de desarrollador full stack, remoto o híbrido. Si tienes una vacante, cuéntame del equipo y las tecnologías que usan.",
                "I'm looking for a full stack developer position, remote or hybrid. If you have an opening, tell me about the team and the technologies you use."
              )}
            </p>

            <nav aria-label={t("Enlaces de contacto", "Contact links")} className="mt-5 md:mt-auto md:pt-8">
              <ul className="flex justify-between gap-2 md:flex-col md:gap-3">
                {socialLinks.map(({ href, label, display, icon }) => (
                  <li key={href}>
                    <motion.a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      aria-label={t(label)}
                      whileHover={{ x: 3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/15 transition-colors group-hover:bg-white group-hover:text-indigo-700 md:h-10 md:w-10">{icon}</span>
                      {/* En celular solo el ícono; el nombre va en la etiqueta accesible */}
                      <span className="hidden min-w-0 break-words text-sm font-medium md:block">{t(display)}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Formulario */}
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-5 sm:space-y-5 sm:p-8 relative"
            aria-label={t("Formulario de contacto", "Contact form")}
          >
            {/* Trampa para bots: fuera de la vista, del teclado y de los lectores de pantalla */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-label="Website" />
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">{t("¿Sobre qué es?", "What is it about?")}</legend>
              <div className="flex flex-wrap gap-2">
                {[t("Una vacante", "A job opening"), t("Un proyecto", "A project"), t("Otra cosa", "Something else")].map((reason, i) => (
                  <label key={reason} className="cursor-pointer">
                    <input type="radio" name="motivo" value={reason} defaultChecked={i === 0} className="peer sr-only" />
                    <span className="flex min-h-11 items-center rounded-full border border-gray-300 px-4 text-sm font-medium text-gray-700 transition-colors hover:border-indigo-500 peer-checked:border-indigo-600 peer-checked:bg-indigo-600 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 peer-focus-visible:ring-offset-2 dark:border-gray-700 dark:text-gray-300 dark:ring-offset-gray-900">
                      {reason}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("Nombre", "Name")} <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                maxLength={80}
                type="text"
                required
                autoComplete="name"
                placeholder={t("Tu nombre", "Your name")}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("Correo", "Email")} <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                placeholder={t("tu@correo.com", "you@email.com")}
                className={inputClass}
              />
            </div>

            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t("Mensaje", "Message")} <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                maxLength={4000}
                required
                rows={4}
                placeholder={t("Cuéntame del equipo, el puesto o la idea", "Tell me about the team, the position or the idea")}
                className={inputClass}
              />
            </div>

            <motion.div whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={status === "sending"}
              >
                {status === "sending" && (
                  <>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                      className="inline-block h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                      aria-hidden="true"
                    />
                    {t("Enviando…", "Sending…")}
                  </>
                )}
                {status === "sent" && (
                  <>
                    <CheckCircle size={16} aria-hidden="true" />
                    {t("¡Mensaje enviado!", "Message sent!")}
                  </>
                )}
                {status === "error" && (
                  <>
                    <Send size={16} aria-hidden="true" />
                    {t("No se envió, intenta de nuevo", "Not sent, please try again")}
                  </>
                )}
                {status === "idle" && (
                  <>
                    <Send size={16} aria-hidden="true" />
                    {t("Enviar mensaje", "Send message")}
                  </>
                )}
              </Button>
            </motion.div>
            {status === "sent" && (
              <p role="status" className="text-center text-sm text-green-600 dark:text-green-400">
                {t("Gracias por escribirme, te respondo pronto a tu correo.", "Thanks for writing, I'll reply to your email soon.")}
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="text-center text-sm text-red-600 dark:text-red-400">
                {t("Algo salió mal. Puedes escribirme directo a", "Something went wrong. You can email me directly at")} abrahamrobledo0402@gmail.com
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

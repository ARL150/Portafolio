"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { answer, greeting, type BotReply } from "@/data/chatbot";
import { useLang } from "@/lib/i18n";

type Message = { id: number; from: "user"; text: string } | ({ id: number; from: "bot" } & BotReply);

/** Asistente con respuestas automáticas; todo corre en el navegador, sin enviar datos. */
export default function ChatBot() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", ...greeting(lang) }]);
  const [typing, setTyping] = useState(false);
  const [value, setValue] = useState("");
  const [atTop, setAtTop] = useState(true);
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Al bajar, el botón se reduce al ícono para no tapar el contenido
  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY < 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    // En táctil no se enfoca para no abrir el teclado encima del chat
    if (open && window.matchMedia("(hover: hover)").matches) inputRef.current?.focus();
  }, [open]);

  const close = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  const ask = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setValue("");
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", ...answer(text, lang) }]);
      setTyping(false);
    }, 650);
  };

  const last = messages[messages.length - 1];
  const suggestions = !typing && last.from === "bot" ? last.next : undefined;

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id="chatbot"
            role="dialog"
            aria-label={t("Asistente de Abraham", "Abraham's assistant")}
            onKeyDown={(e) => e.key === "Escape" && close()}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-24 z-[60] flex h-[min(560px,calc(100dvh-8rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-900 sm:inset-x-auto sm:right-6 sm:w-[380px]"
          >
            <div className="flex items-center gap-3 bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 py-3 text-white">
              <Logo size={38} className="rounded-[10px] ring-2 ring-white/40" />
              <div className="flex-1">
                <p className="font-semibold leading-tight">{t("Asistente de Abraham", "Abraham's assistant")}</p>
                <p className="text-xs text-white/90">{t("Respuestas automáticas al instante", "Instant automatic answers")}</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label={t("Cerrar chat", "Close chat")}
                className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white"
              >
                <X size={18} />
              </button>
            </div>

            <div ref={bodyRef} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={m.from === "user" ? "flex justify-end" : "max-w-[88%]"}
                >
                  <p
                    className={
                      m.from === "user"
                        ? "max-w-[85%] break-words rounded-2xl rounded-br-sm bg-indigo-600 px-3.5 py-2 text-white"
                        : "w-fit whitespace-pre-line rounded-2xl rounded-bl-sm bg-gray-100 px-3.5 py-2 leading-relaxed text-gray-800 dark:bg-gray-800 dark:text-gray-100"
                    }
                  >
                    {m.text}
                  </p>
                  {m.from === "bot" && m.links && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.links.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target={/^http|\.pdf$/.test(l.href) ? "_blank" : undefined}
                          rel="noopener noreferrer"
                          onClick={() => {
                            // En móvil el panel tapa la sección a la que se navega
                            if (l.href.startsWith("#") && window.innerWidth < 640) setOpen(false);
                          }}
                          className="inline-flex items-center rounded-lg bg-indigo-50 px-3 py-1.5 font-medium text-indigo-700 transition-colors hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 dark:hover:bg-indigo-900"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              {typing && (
                <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-3 dark:bg-gray-800">
                  <span className="sr-only">{t("Escribiendo…", "Typing…")}</span>
                  {[0, 1, 2].map((i) => (
                    <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 0.15}s` }} className="h-1.5 w-1.5 animate-bounce rounded-full bg-gray-500" />
                  ))}
                </div>
              )}
              {suggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-full border border-indigo-300 px-3 py-1.5 text-left text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white dark:border-indigo-700 dark:text-indigo-300 dark:hover:bg-indigo-600 dark:hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(value);
              }}
              className="flex items-center gap-2 border-t border-gray-200 p-3 dark:border-gray-700"
            >
              <label htmlFor="chat-input" className="sr-only">{t("Escribe tu pregunta", "Type your question")}</label>
              <input
                id="chat-input"
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                maxLength={200}
                autoComplete="off"
                placeholder={t("Escribe tu pregunta", "Type your question")}
                className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 sm:text-sm"
              />
              <button
                type="submit"
                disabled={!value.trim() || typing}
                aria-label={t("Enviar pregunta", "Send question")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={toggleRef}
        type="button"
        data-fab=""
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chatbot"
        aria-label={open ? t("Cerrar chat", "Close chat") : t("Abrir chat", "Open chat")}
        className="fixed bottom-5 right-4 z-[60] flex h-14 min-w-14 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-700 px-4 font-semibold text-white shadow-lg shadow-indigo-600/40 transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-400 sm:right-6"
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {atTop && !open && <span className="hidden pr-1 text-sm sm:inline">{t("Pregúntame", "Ask me")}</span>}
      </button>
    </>
  );
}

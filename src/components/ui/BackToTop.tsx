"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLang } from "@/lib/i18n";

/** Botón de volver arriba con anillo de progreso de lectura. */
export default function BackToTop() {
  const { t } = useLang();
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#inicio"
          data-fab=""
          aria-label={t("Volver arriba", "Back to top")}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-[9rem] right-[1.375rem] z-40 flex h-11 w-11 sm:right-[1.875rem] items-center justify-center rounded-full bg-white text-indigo-600 shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-indigo-400"
        >
          <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
            <circle cx="24" cy="24" r="21" fill="none" strokeWidth="3" className="stroke-gray-200 dark:stroke-gray-700" />
            <motion.circle
              cx="24" cy="24" r="21" fill="none" strokeWidth="3" strokeLinecap="round"
              className="stroke-indigo-500"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <ArrowUp size={18} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

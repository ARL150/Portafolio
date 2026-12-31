"use client";

import { useEffect } from "react";
import { useScroll, useSpring, motion } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Al bajar, los botones flotantes se apartan para no tapar la lectura; vuelven al subir o al llegar al final
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) < 8) return;
      const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      document.body.classList.toggle("fabs-away", y > last && y > 300 && !atEnd);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.body.classList.remove("fabs-away");
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"
      style={{ scaleX }}
    />
  );
}

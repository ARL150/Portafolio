"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { languages, levels, moreSoftSkills, softSkills, technicalSkills } from "@/data/skills";
import { projects } from "@/data/projects";
import { education, studyAreas, workExperience } from "@/data/experience";
import { certKinds, certifications, type CertGroup } from "@/data/certifications";
import { engineeringAreas } from "@/data/engineering";
import { cvFiles, githubUrl, phoneDisplay } from "@/lib/site";
import { tx, type Text, type Translate } from "@/lib/lang";
import { useLang } from "@/lib/i18n";

type Tone = "plain" | "title" | "muted" | "ok" | "err" | "accent";
type Line = { text: string; tone?: Tone };
type Entry = { id: number; cmd: string; lines: Line[] };

const toneClass: Record<Tone, string> = {
  plain:  "text-gray-200",
  title:  "font-bold text-indigo-300",
  muted:  "text-gray-500",
  ok:     "text-green-400",
  err:    "text-red-400",
  accent: "text-cyan-300",
};

const email = "abrahamrobledo0402@gmail.com";

type Command = { help: Text; run: (t: Translate) => Line[] };

const commands: Record<string, Command> = {
  about: {
    help: tx("quién soy", "who I am"),
    run: (t) => [
      { text: "Abraham Robledo", tone: "title" },
      { text: "Software Developer | Full Stack Developer" },
      { text: t("Desarrollo sistemas empresariales, tiendas en línea e integraciones para clientes reales.", "I build business systems, online stores and integrations for real clients.") },
      { text: t("Busco: puesto de desarrollador en home office", "Looking for: a remote developer position"), tone: "accent" },
      { text: t("Promedio: 9.65 / 10", "GPA: 9.65 / 10"), tone: "ok" },
      { text: t("EGEL-CENEVAL: Desempeño Sobresaliente", "EGEL-CENEVAL: Outstanding Performance"), tone: "ok" },
    ],
  },
  projects: {
    help: tx("proyectos", "projects"),
    run: (t) =>
      projects.flatMap((p) => [
        { text: t(p.title) + (p.client ? " — " + t(p.client) : ""), tone: "title" as const },
        { text: "  " + t(p.description) },
        ...(p.demo ? [{ text: "  url: " + p.demo, tone: "muted" as const }] : []),
        { text: "  stack: " + p.stack.join(", "), tone: "accent" as const },
      ]),
  },
  skills: {
    help: tx("tecnologías por categoría", "technologies by category"),
    run: (t) =>
      technicalSkills.flatMap((c) => [
        { text: t(c.category), tone: "title" as const },
        { text: "  " + c.skills.map((s) => t(s.name)).join(" · ") },
      ]),
  },
  stack: {
    help: tx("tecnologías por nivel de experiencia", "technologies by experience level"),
    run: (t) =>
      levels.flatMap((l) => [
        { text: `${t(l.label)} — ${t(l.hint)}`, tone: "title" as const },
        { text: "  " + technicalSkills.flatMap((c) => c.skills.filter((s) => s.level === l.id).map((s) => t(s.name))).join(" · ") },
      ]),
  },
  cloud: {
    help: tx("nube, hosting y despliegue", "cloud, hosting and deployment"),
    run: (t) => [
      ...technicalSkills
        .filter((c) => c.icon === "cloud" || c.icon === "devops")
        .flatMap((c) => [{ text: t(c.category), tone: "title" as const }, { text: "  " + c.skills.map((s) => t(s.name)).join(" · ") }]),
      { text: t("Formación", "Training"), tone: "title" },
      ...certifications.filter((c) => c.group !== "professional").map((c) => ({ text: `  ▸ ${c.title} (${t(c.date)})` })),
    ],
  },
  engineering: {
    help: tx("bases de ingeniería de software", "software engineering foundations"),
    run: (t) =>
      engineeringAreas.flatMap((a) => [
        { text: t(a.title), tone: "title" as const },
        { text: "  " + a.topics.map((x) => t(x)).join(" · ") },
        { text: "  " + t(a.proof), tone: "muted" as const },
      ]),
  },
  softnext: {
    help: tx("mi iniciativa de desarrollo", "my development venture"),
    run: (t) => [
      { text: "Softnext", tone: "title" },
      { text: t("Fundador y desarrollador. Software a la medida para negocios:", "Founder and developer. Custom software for businesses:") },
      { text: t("sistemas administrativos, e-commerce, integraciones, automatización y nube.", "administrative systems, e-commerce, integrations, automation and cloud.") },
      { text: "https://www.softnext.tech", tone: "accent" },
    ],
  },
  experience: {
    help: tx("experiencia laboral", "work experience"),
    run: (t) =>
      workExperience.flatMap((e) => [
        { text: `${t(e.title)} @ ${t(e.organization)}`, tone: "title" as const },
        { text: `  ${t(e.period)} · ${t(e.location)}`, tone: "muted" as const },
        ...e.bullets.map((b) => ({ text: "  ▸ " + t(b) })),
      ]),
  },
  education: {
    help: tx("formación académica", "education"),
    run: (t) => [
      ...education.flatMap((e) => [
        { text: `${t(e.title)} — ${t(e.organization)}`, tone: "title" as const },
        { text: `  ${t(e.period)}`, tone: "muted" as const },
        ...e.bullets.map((b) => ({ text: "  ▸ " + t(b) })),
      ]),
      { text: t("Áreas de formación", "Areas of study"), tone: "title" },
      ...studyAreas.flatMap((a) => [
        { text: "  " + t(a.title), tone: "accent" as const },
        { text: "    " + a.subjects.map((x) => t(x)).join(" · ") },
      ]),
    ],
  },
  certifications: {
    help: tx("certificaciones y cursos", "certifications and courses"),
    run: (t) =>
      (Object.keys(certKinds) as CertGroup[]).map((id) => ({ id, label: certKinds[id] })).flatMap((g) => [
        { text: t(g.label), tone: "title" as const },
        ...certifications.filter((c) => c.group === g.id).map((c) => ({ text: `  [OK] ${c.title} · ${c.issuer} · ${t(c.date)}`, tone: "ok" as const })),
      ]),
  },
  soft: {
    help: tx("habilidades blandas e idiomas", "soft skills and languages"),
    run: (t) => [
      ...softSkills.flatMap((s) => [
        { text: t(s.title), tone: "title" as const },
        { text: "  " + t(s.text) },
        { text: "  ▸ " + t(s.proof), tone: "ok" as const },
      ]),
      { text: t("También", "Also"), tone: "title" },
      { text: "  " + moreSoftSkills.map((s) => t(s)).join(" · ") },
      { text: t("Idiomas", "Languages"), tone: "title" },
      ...languages.map((l) => ({ text: `  ▸ ${t(l.lang)}: ${t(l.level)}` })),
    ],
  },
  contact: {
    help: tx("cómo contactarme", "how to reach me"),
    run: (t) => [
      { text: t("Hablemos:", "Let's talk:"), tone: "title" },
      { text: `  ${t("teléfono", "phone").padEnd(10)}${phoneDisplay} ${t("(también WhatsApp)", "(also WhatsApp)")}` },
      { text: `  ${t("correo", "email").padEnd(10)}${email}` },
      { text: "  github    github.com/ARL150" },
      { text: "  linkedin  linkedin.com/in/abraham-robledo-82a750271" },
    ],
  },
  github: {
    help: tx("mi código", "my code"),
    run: (t) => [
      { text: githubUrl, tone: "accent" },
      ...projects.filter((p) => p.github).map((p) => ({ text: `  ▸ ${t(p.title)}: ${p.github}` })),
    ],
  },
};

/** Nombres cortos que ya funcionaban. */
const aliases: Record<string, string> = { certs: "certifications" };

const helpLines = (t: Translate): Line[] => [
  { text: t("Comandos disponibles:", "Available commands:"), tone: "title" },
  ...Object.entries(commands).map(([name, c]) => ({ text: `  ${name.padEnd(16)}${t(c.help)}` })),
  { text: `  ${"cv".padEnd(16)}${t("descargar mi CV en PDF", "download my résumé as a PDF")}` },
  { text: `  ${"clear".padEnd(16)}${t("limpiar la terminal", "clear the terminal")}` },
  { text: t("  (hay un comando secreto... pista: sudo)", "  (there is a secret command... hint: sudo)"), tone: "muted" },
];

const chips = ["help", "about", "projects", "stack", "cloud", "engineering", "softnext", "experience", "education", "certifications", "contact", "cv"];

const welcome = (t: Translate): Entry => ({
  id: 0,
  cmd: "",
  lines: [
    { text: t("Bienvenido a mi CV interactivo", "Welcome to my interactive résumé"), tone: "title" },
    { text: t("Escribe un comando (prueba 'help') o toca uno de los botones de abajo.", "Type a command (try 'help') or tap one of the buttons below."), tone: "muted" },
  ],
});

export default function InteractiveCV() {
  const { t } = useLang();
  const [entries, setEntries] = useState<Entry[]>(() => [welcome(t)]);
  const [value, setValue] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  const scrollDown = () =>
    requestAnimationFrame(() => {
      const el = bodyRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    });

  const run = (raw: string) => {
    const typed = raw.trim().toLowerCase();
    if (!typed) return;
    const cmd = Object.hasOwn(aliases, typed) ? aliases[typed] : typed;
    setPast((p) => [...p, typed]);
    setCursor(-1);

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    let lines: Line[];
    if (cmd === "cv") {
      const a = document.createElement("a");
      a.href = t(...cvFiles);
      a.download = t("CV-Abraham-Robledo.pdf", "Abraham-Robledo-Resume.pdf");
      a.click();
      lines = [{ text: t("Descargando cv.pdf ... [OK]", "Downloading cv-en.pdf ... [OK]"), tone: "ok" }];
    } else if (cmd === "sudo hire-me" || cmd === "sudo hire me") {
      lines = [
        { text: t("[sudo] verificando credenciales de reclutador...", "[sudo] checking recruiter credentials..."), tone: "muted" },
        { text: t("[OK] Permiso concedido", "[OK] Permission granted"), tone: "ok" },
        { text: t("Abraham Robledo fue añadido a tu equipo con éxito", "Abraham Robledo was successfully added to your team"), tone: "accent" },
        { text: t("Siguiente paso: escribe 'contact' y hablemos.", "Next step: type 'contact' and let's talk.") },
      ];
    } else if (cmd.startsWith("sudo")) {
      lines = [{ text: t("Casi... prueba con: sudo hire-me", "Almost... try: sudo hire-me"), tone: "accent" }];
    } else if (cmd === "ls") {
      lines = [{ text: ["help", ...Object.keys(commands), "cv", "clear"].join("   ") }];
    } else if (cmd === "whoami") {
      lines = [{ text: t("un recién egresado de ingeniería que quiere trabajar contigo", "a recent engineering graduate who wants to work with you"), tone: "accent" }];
    } else if (cmd === "help") {
      lines = helpLines(t);
    } else if (Object.hasOwn(commands, cmd)) {
      lines = commands[cmd].run(t);
    } else {
      lines = [{ text: t(`comando no encontrado: ${typed}. Escribe 'help'.`, `command not found: ${typed}. Type 'help'.`), tone: "err" }];
    }

    setEntries((e) => [...e, { id: nextId.current++, cmd: raw.trim(), lines }]);
    scrollDown();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && past.length) {
      e.preventDefault();
      const i = cursor === -1 ? past.length - 1 : Math.max(0, cursor - 1);
      setCursor(i);
      setValue(past[i]);
    } else if (e.key === "ArrowDown" && cursor !== -1) {
      e.preventDefault();
      const i = cursor + 1;
      if (i >= past.length) {
        setCursor(-1);
        setValue("");
      } else {
        setCursor(i);
        setValue(past[i]);
      }
    }
  };

  return (
    <section id="cv-interactivo" aria-label={t("CV interactivo", "Interactive résumé")} className="hidden md:block px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          title={t("Explora mi CV", "Explore my résumé")}
          subtitle={t("Escríbele a la terminal como si fuera mi currículum", "Talk to the terminal as if it were my résumé")}
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-xl border border-gray-800 bg-gray-950 shadow-2xl shadow-indigo-500/10"
          onClick={() => inputRef.current?.focus({ preventScroll: true })}
        >
          {/* Barra superior */}
          <div className="flex items-center gap-2 border-b border-white/10 bg-gray-900 px-4 py-2.5">
            <span className="h-3 w-3 rounded-full bg-red-500/80" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" aria-hidden="true" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" aria-hidden="true" />
            <span className="ml-3 font-mono text-xs text-gray-500">abraham@cv: ~</span>
          </div>

          {/* Salida */}
          <div
            ref={bodyRef}
            role="log"
            aria-live="polite"
            className="h-[360px] space-y-4 overflow-y-auto p-5 font-mono text-[13px] leading-relaxed sm:text-sm"
          >
            {entries.map((en) => (
              <motion.div key={en.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                {en.cmd && (
                  <p>
                    <span className="text-green-400">$</span> <span className="text-white">{en.cmd}</span>
                  </p>
                )}
                {en.lines.map((l, i) => (
                  <p key={i} className={`whitespace-pre-wrap break-words ${toneClass[l.tone ?? "plain"]}`}>
                    {l.text}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              run(value);
              setValue("");
            }}
            className="flex items-center gap-2 border-t border-white/10 px-5 py-3 font-mono text-sm"
          >
            <label htmlFor="cv-input" className="sr-only">{t("Escribe un comando", "Type a command")}</label>
            <span className="text-green-400" aria-hidden="true">$</span>
            <input
              id="cv-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={t("escribe 'help'...", "type 'help'...")}
              className="min-w-0 flex-1 bg-transparent text-white placeholder-gray-600 caret-green-400 outline-none"
            />
          </form>

          {/* Atajos */}
          <div className="flex flex-wrap gap-2 border-t border-white/10 bg-gray-900/60 px-5 py-3">
            {chips.map((c) => (
              <motion.button
                key={c}
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={(e) => {
                  e.stopPropagation();
                  run(c);
                }}
                className="rounded-md border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-200 transition-colors hover:bg-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {c}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

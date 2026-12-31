"use client";

import { Check, ExternalLink, X } from "lucide-react";
import { GitHubIcon } from "@/components/ui/Icons";
import Badge from "@/components/ui/Badge";
import type { Project } from "@/data/projects";
import { useLang } from "@/lib/i18n";

export const caseId = (id: string) => `caso-${id}`;

export const openCase = (id: string) => (document.getElementById(caseId(id)) as HTMLDialogElement | null)?.showModal();

/** Caso completo de un proyecto. El <dialog> nativo ya resuelve foco, Escape y fondo. */
export default function CaseDialog({ project }: { project: Project }) {
  const { t } = useLang();
  const { study } = project;
  const heading = "text-sm font-semibold text-gray-900 dark:text-white";
  const body = "mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400";
  const link = "inline-flex items-center gap-1.5 rounded text-sm font-semibold text-indigo-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400";

  return (
    <dialog
      id={caseId(project.id)}
      aria-labelledby={`${caseId(project.id)}-t`}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="case-dialog m-auto max-h-[85dvh] w-[min(42rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-gray-200 bg-white p-0 text-left shadow-2xl dark:border-gray-700 dark:bg-gray-900"
    >
      <div className="flex max-h-[85dvh] flex-col">
        <div className="flex items-start gap-4 border-b border-gray-200 px-6 py-4 dark:border-gray-700">
          <div className="flex-1">
            <h3 id={`${caseId(project.id)}-t`} className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white">
              {t(project.title)}
            </h3>
            {project.client && <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">{t(project.client)}</p>}
          </div>
          <form method="dialog">
            <button
              aria-label={t("Cerrar", "Close")}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="space-y-5 overflow-y-auto overscroll-contain px-6 py-5">
          <div>
            <h4 className={heading}>{t("Qué problema resuelve", "The problem it solves")}</h4>
            <p className={body}>{t(study.problem)}</p>
          </div>
          <div>
            <h4 className={heading}>{t("Qué desarrollé", "What I built")}</h4>
            <p className={body}>{t(study.built)}</p>
          </div>
          <div>
            <h4 className={heading}>{t("Funcionalidades", "Features")}</h4>
            <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {study.features.map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {t(f)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className={heading}>{t("Resultado", "Result")}</h4>
            <p className={body}>{t(study.result)}</p>
          </div>
          <div>
            <h4 className={heading}>{t("Tecnologías", "Technologies")}</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>
          </div>
          {(project.demo || project.github) && (
            <div className="flex flex-wrap gap-x-6 gap-y-2 pb-1">
              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className={link}>
                  <ExternalLink size={15} aria-hidden="true" />
                  {t("Visitar sitio", "Visit site")}
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className={link}>
                  <GitHubIcon size={15} />
                  {t("Ver código", "View code")}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

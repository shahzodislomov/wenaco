"use client";

import { useEffect } from "react";
import { ArrowUpRight, Layers, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#090e11] p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full border border-[#5eead4]/40 bg-[#5eead4]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#5eead4]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#a9b8ae]">{project.status}</span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#eef4ee] md:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[#a9b8ae]">{project.tagline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-white/10 p-2 text-[#a9b8ae] transition hover:border-white/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[#d3dfd7]">{project.description}</p>

        <div className="mb-6 rounded-xl border border-white/10 bg-[#06090b] p-4">
          <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#b9ff4a]">
            <Layers className="h-3.5 w-3.5" />
            <span>Architecture & Security Notes</span>
          </div>
          <ul className="space-y-2 text-sm text-[#a9b8ae]">
            {project.architecture.map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#b9ff4a]" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#dbe5de]"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#b9ff4a] px-4 py-2 font-mono text-xs font-medium text-[#050708] transition hover:bg-[#cbff76]"
            >
              <span>View Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

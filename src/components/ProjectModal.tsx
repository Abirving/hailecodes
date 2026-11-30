"use client";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { External, Pills } from "./Shared";
export function Specs({ project }: { project: Project }) {
  return (
    <dl className="specs">
      {project.specs.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
export function ProjectModal({
  project,
  close,
}: {
  project: Project;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [challenges, setChallenges] = useState(false);
  useEffect(() => {
    const modal = ref.current;
    const trigger = document.activeElement as HTMLElement | null;
    modal?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal?.close();
      document.body.style.overflow = old;
      trigger?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="projectTitle"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialogBody">
        <div className="row">
          <p className="label">Build / {project.id}</p>
          <button
            className="icon"
            onClick={close}
            aria-label="Close project details"
            autoFocus
          >
            <X />
          </button>
        </div>
        <span className="status">{project.status}</span>
        <h2 id="projectTitle">{project.name}</h2>
        <p>{project.subtitle}</p>
        <Pills items={project.tags} />
        <div
          className="filters modalFilters"
          role="group"
          aria-label="Project details"
        >
          {["Architecture & Stack", "Engineering Challenges"].map((t, i) => (
            <button
              key={t}
              aria-pressed={challenges === Boolean(i)}
              onClick={() => setChallenges(Boolean(i))}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="modalCopy" aria-live="polite">
          {challenges ? project.challenges : project.architecture}
        </p>
        <Specs project={project} />
        <div className="buttons">
          {project.live && (
            <External className="btn primary" href={project.live}>
              View live
            </External>
          )}
          {project.code && (
            <External className="btn secondary" href={project.code}>
              View code
            </External>
          )}
          {project.privateRepo && (
            <span className="muted">Private client repo</span>
          )}
        </div>
      </div>
    </dialog>
  );
}

"use client";
import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Braces,
  GraduationCap,
  Layers,
  TrendingUp,
  Waypoints,
} from "lucide-react";
import { projects, type Category, type Project } from "@/data/portfolio";
import { External, Label, Pills } from "./Shared";
import { ProjectModal, Specs } from "./ProjectModal";
const categories = [
  "All builds",
  "Full-Stack",
  "AI & Bots",
  "Client Work",
] as const;
const icons = [Waypoints, Bot, Braces, GraduationCap, TrendingUp];
export function ProjectsSection() {
  const [filter, setFilter] = useState<Category | "All builds">("All builds");
  const [current, setCurrent] = useState<Project | null>(null);
  const visible = projects.filter(
    (p) => filter === "All builds" || p.categories.includes(filter),
  );
  return (
    <section id="projects" className="section container">
      <Label>01 / Selected builds</Label>
      <h2>
        Practical architecture.
        <br />
        <em>Shipped to production.</em>
      </h2>
      <div className="filterBar">
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <span className="label" aria-live="polite">
          {String(visible.length).padStart(2, "0")}{" "}
          {visible.length === 1 ? "project" : "projects"}
        </span>
      </div>
      <div className="projectsGrid">
        {visible.map((p) => {
          const Icon = icons[Number(p.id) - 1];
          return (
            <article className="projectCard" key={p.id}>
              <div className="row">
                <span className="projectGlyph">
                  <Icon />
                </span>
                <span className="status">{p.status}</span>
              </div>
              <p className="label">
                /{p.id} · {p.domain}
              </p>
              <h3>{p.name}</h3>
              <p className="subtitle">{p.subtitle}</p>
              <div className="callout">
                <Layers size={15} />
                {p.callout}
              </div>
              <strong className="tagline">{p.tagline}</strong>
              <p>{p.summary}</p>
              <Specs project={p} />
              <Pills items={p.tags} />
              <div className="projectActions">
                <div>
                  {p.live && <External href={p.live}>View live</External>}
                  {p.code && <External href={p.code}>Code</External>}
                  {p.privateRepo && <small>Private client repo</small>}
                </div>
                <button onClick={() => setCurrent(p)}>
                  Inspect architecture <ArrowRight size={16} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {current && (
        <ProjectModal
          key={current.id}
          project={current}
          close={() => setCurrent(null)}
        />
      )}
    </section>
  );
}

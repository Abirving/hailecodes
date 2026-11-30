import {
  ArrowDown,
  Braces,
  Cloud,
  Code2,
  Database,
  Box,
  GitFork,
  GraduationCap,
} from "lucide-react";
import { coreStack, identity } from "@/data/portfolio";
import { Architecture } from "./Architecture";
import { External } from "./Shared";
export function Hero() {
  const icons = [Code2, Braces, Cloud, Code2, Database, Box];
  return (
    <section className="hero">
      <div className="container">
        <div className="heroGrid">
          <div>
            <p className="heroLabel">
              <i /> Architecture. Automation. Scale.
            </p>
            <h1>
              Clean code.
              <br />
              <span>Real </span>
              <em>systems.</em>
            </h1>
            <p className="lead">
              I’m {identity.name}. I build full-stack web apps, Telegram
              automations, and AI workflows that ship to production.
            </p>
            <div className="buttons">
              <a className="btn primary" href="#projects">
                View selected builds <ArrowDown size={16} />
              </a>
              <External className="btn secondary" href={identity.github}>
                <GitFork size={16} />
                GitHub @Abirving
              </External>
            </div>
          </div>
          <Architecture />
        </div>
        <div className="stackStrip">
          <div className="degree">
            <GraduationCap />
            <div>
              <b>B.S. in Computer Science</b>
              <small>Full-stack web, bots &amp; cloud</small>
            </div>
          </div>
          <div className="stackList">
            <span className="label">Core stack</span>
            {coreStack.map((s, i) => {
              const Icon = icons[i];
              return (
                <span key={s}>
                  <Icon size={15} />
                  {s}
                </span>
              );
            })}
          </div>
        </div>
        <a className="scrollCue" href="#projects">
          <ArrowDown size={13} /> Scroll to explore
        </a>
      </div>
    </section>
  );
}

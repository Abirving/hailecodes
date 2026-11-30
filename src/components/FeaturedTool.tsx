"use client";
import { useState } from "react";
import { Bot, Check } from "lucide-react";
import { featured } from "@/data/portfolio";
import { Label, External } from "./Shared";
export function FeaturedTool() {
  const [choice, setChoice] = useState<"audit" | "digest">("audit");
  const sample = featured[choice];
  return (
    <section className="section container" id="tool">
      <Label>05 / Featured live system</Label>
      <div className="split">
        <div>
          <h2>{featured.title}</h2>
          <p className="handle">{featured.handle}</p>
          <p className="bodyLarge">
            A full-stack Telegram bot and analytics dashboard I designed,
            engineered, and deployed for digital marketers.
          </p>
          <ul className="highlights">
            {featured.highlights.map(([t, b]) => (
              <li key={t}>
                <Check size={16} />
                <div>
                  <strong>{t}</strong>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="buttons">
            <External className="btn primary" href={featured.dashboard}>
              Open live dashboard
            </External>
            <External className="btn secondary" href={featured.source}>
              View source on GitHub
            </External>
          </div>
        </div>
        <div className="botCard">
          <div className="botHead">
            <Bot />
            <span>Online · Next.js 15 + grammY + Supabase</span>
          </div>
          <div className="botBody">
            <p className="label">Simulated bot session</p>
            <div className="commands" role="group" aria-label="Preview command">
              {(["audit", "digest"] as const).map((c) => (
                <button
                  aria-pressed={choice === c}
                  key={c}
                  onClick={() => setChoice(c)}
                >
                  /{c}
                </button>
              ))}
            </div>
            <div className="reply" aria-live="polite">
              <strong>› {sample.command}</strong>
              <pre>{JSON.stringify(sample.response, null, 2)}</pre>
            </div>
            <External href={featured.dashboard}>View live dashboard</External>
          </div>
        </div>
      </div>
    </section>
  );
}

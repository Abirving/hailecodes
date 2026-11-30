import { Code2, Database, Bot, ShieldCheck } from "lucide-react";
import { capabilities } from "@/data/portfolio";
import { Label, Pills } from "./Shared";
const icons = [Code2, Database, Bot, ShieldCheck];
export function CapabilitiesBento() {
  return (
    <section id="capabilities" className="section container">
      <Label>03 / Technical capabilities</Label>
      <h2>My engineering stack.</h2>
      <div className="bento">
        {capabilities.map((c, i) => {
          const Icon = icons[i];
          return (
            <article className="cap" key={c.name}>
              <Icon className="water" aria-hidden="true" />
              <p className="label">0{i + 1} / Capability</p>
              <h3>{c.name}</h3>
              <p>{c.body}</p>
              <Pills items={c.tags} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

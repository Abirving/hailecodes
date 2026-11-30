import { principles } from "@/data/portfolio";
import { Label } from "./Shared";
export function PrinciplesGrid() {
  return (
    <section id="principles" className="band">
      <div className="container section">
        <Label>04 / Engineering principles</Label>
        <h2>How I build.</h2>
        <div className="principles">
          {principles.map(([title, body], i) => (
            <article key={title}>
              <span className="number">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { MapPin, Languages } from "lucide-react";
import { domains, identity } from "@/data/portfolio";
import { Label, Mark, Pills } from "./Shared";
export function AboutSection() {
  return (
    <section id="about" className="band">
      <div className="container section">
        <Label>02 / The engineer behind the code</Label>
        <div className="aboutGrid">
          <div className="idCard">
            <Mark />
            <h3>{identity.name}</h3>
            <p>{identity.role}</p>
            <div className="idLines">
              <span>
                <MapPin size={15} />
                {identity.location}
              </span>
              <span>
                <Languages size={15} />
                EN / <span lang="am">አማርኛ</span>
              </span>
            </div>
          </div>
          <div>
            <h2>
              A builder’s rigor.
              <br />
              <em>A product mindset.</em>
            </h2>
            <p className="bodyLarge">
              I’m a Computer Science graduate building end-to-end web apps,
              Telegram bots, and AI tools with Next.js, TypeScript, Python,
              Cloudflare Workers, and Supabase.
            </p>
            <p>
              My 1.5+ years in digital marketing and growth strategy shape how I
              build. I start with what people actually do, then design the
              system around the outcome they need.
            </p>
            <Label>Domains I build for</Label>
            <Pills items={domains} />
          </div>
        </div>
      </div>
    </section>
  );
}

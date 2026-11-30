import { ArrowUp } from "lucide-react";
import { identity } from "@/data/portfolio";
import { Mark, External } from "./Shared";
export function Footer() {
  return (
    <footer className="container footer">
      <div>
        <Mark />
        <span>Clean code. Real systems.</span>
      </div>
      <div>
        <span>© 2026 {identity.name}</span>
        <External href={identity.marketing}>Marketing portfolio</External>
      </div>
      <a href="#top">
        Back to top <ArrowUp size={15} />
      </a>
    </footer>
  );
}

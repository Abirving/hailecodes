import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

export function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      hs<span>.</span>
    </span>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return <p className="label">{children}</p>;
}
export function Pills({ items }: { items: string[] }) {
  return (
    <ul className="pills" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
export function External({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

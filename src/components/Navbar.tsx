"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, GitFork, Menu, X } from "lucide-react";
import { identity, navigation } from "@/data/portfolio";
import { Mark } from "./Shared";
export function Navbar() {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document
          .querySelector<HTMLButtonElement>(".menuSwitch[aria-expanded=true]")
          ?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="header">
      <div className="container nav">
        <a
          href="#top"
          className="identity"
          onClick={() => setMenu(false)}
          aria-label="Hailegebriel Samuel, back to top"
        >
          <Mark />
          <span>
            <strong>{identity.name}</strong>
            <small>{identity.role}</small>
          </span>
        </a>
        <nav aria-label="Main navigation" className="desktopNav">
          {navigation.map(([label, url]) => (
            <a key={label} href={url}>
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <a
            className="icon gitIcon"
            href={identity.github}
            aria-label="GitHub profile"
          >
            <GitFork />
          </a>
          <a className="talk" href="#contact">
            Let’s talk <ArrowUpRight size={16} />
          </a>
          <button
            className="icon menuSwitch"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="mobileNav"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav
        id="mobileNav"
        className="mobileNav"
        aria-label="Mobile navigation"
        hidden={!menu}
      >
        {[...navigation, ["Contact", "#contact"]].map(([label, url]) => (
          <a key={label} href={url} onClick={() => setMenu(false)}>
            {label}
            <ArrowUpRight size={16} />
          </a>
        ))}
      </nav>
    </header>
  );
}

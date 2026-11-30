"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, ChevronDown, Mail, Phone, Send } from "lucide-react";
import { identity, inquiries } from "@/data/portfolio";
import { Label, External } from "./Shared";
export function ContactSection() {
  const [draft, setDraft] = useState("");
  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name")).trim(),
      email = String(f.get("email")).trim(),
      details = String(f.get("details")).trim(),
      topic = String(f.get("topic"));
    const body = `Hi Hailegebriel,\n\n${details}\n\n${name}\n${email}`;
    setDraft(body);
    window.location.href = `mailto:${identity.email}?subject=${encodeURIComponent(topic + " — " + name)}&body=${encodeURIComponent(body)}`;
  }
  return (
    <section className="band" id="contact">
      <div className="container section">
        <Label>06 / Contact</Label>
        <div className="split contactGrid">
          <div>
            <h2>
              Let’s build something
              <br />
              <em>that ships.</em>
            </h2>
            <div className="direct">
              <a href={`mailto:${identity.email}`}>
                <Mail size={17} />
                {identity.email}
                <ArrowUpRight size={15} />
              </a>
              <a href={identity.tel}>
                <Phone size={17} />
                {identity.phone}
                <ArrowUpRight size={15} />
              </a>
              {identity.telegram && (
                <External href={identity.telegram}>
                  <Send size={17} />
                  {identity.telegramHandle}
                </External>
              )}
            </div>
            <div className="buttons">
              <External href={identity.github}>GitHub</External>
              {identity.telegram && (
                <External href={identity.telegram}>Telegram</External>
              )}
              {identity.linkedin && (
                <External href={identity.linkedin}>LinkedIn</External>
              )}
            </div>
          </div>
          <form onSubmit={compose} onChange={() => setDraft("")}>
            <h3>Tell me about what you’re building.</h3>
            <div className="fieldPair">
              <label>
                Your name *
                <input
                  required
                  name="name"
                  autoComplete="name"
                  placeholder="Name"
                  maxLength={100}
                  pattern=".*\S.*"
                />
              </label>
              <label>
                Email address *
                <input
                  required
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength={254}
                />
              </label>
            </div>
            <label>
              What can I help with?
              <span className="selectWrap">
                <select name="topic">
                  {inquiries.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </span>
            </label>
            <label>
              Project scope or role details *
              <textarea
                required
                name="details"
                rows={4}
                maxLength={1500}
                placeholder="What would you like to build?"
              />
            </label>
            <button className="btn primary" type="submit">
              Open email draft <ArrowUpRight size={16} />
            </button>
            <small>Review and send the draft in your email app.</small>
            {draft && (
              <details open className="fallback">
                <summary>Email app didn’t open?</summary>
                <p>Copy this message and email it to {identity.email}.</p>
                <textarea
                  readOnly
                  aria-label="Your email draft"
                  value={draft}
                />
              </details>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

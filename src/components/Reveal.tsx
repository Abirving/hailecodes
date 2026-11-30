"use client";
import { useEffect } from "react";
export function Reveal() {
  useEffect(() => {
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.remove("pendingReveal");
            observer.unobserve(target);
          }
        }),
      { rootMargin: "0px 0px 8% 0px" },
    );
    document
      .querySelectorAll(".section h2,.cap,.principles article")
      .forEach((el) => {
        if (el.getBoundingClientRect().top > innerHeight) {
          el.classList.add("pendingReveal");
          observer.observe(el);
        }
      });
    return () => {
      observer.disconnect();
      document
        .querySelectorAll(".pendingReveal")
        .forEach((el) => el.classList.remove("pendingReveal"));
    };
  }, []);
  return null;
}

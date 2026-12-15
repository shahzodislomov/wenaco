"use client";
import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>(".chapter"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      for (const chapter of chapters) {
        const rect = chapter.getBoundingClientRect();
        const opacity = reduced.matches
          ? 1
          : Math.max(
              0.08,
              Math.min(
                1,
                (rect.bottom - window.innerHeight * 0.08) /
                  (window.innerHeight * 0.52),
              ),
            );
        chapter.style.setProperty("--chapter-opacity", String(opacity));
      }
      const shell = document.querySelector<HTMLElement>(".experience");
      if (shell) {
        const p = Math.max(
          0,
          Math.min(
            1,
            (window.scrollY - window.innerHeight * 6.4) /
              (window.innerHeight * 0.6),
          ),
        );
        shell.style.clipPath = `inset(0 ${p * 6.5}% ${p * 4}%)`;
      }
    };

    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", scroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      observer.disconnect();
    };
  }, []);

  return null;
}

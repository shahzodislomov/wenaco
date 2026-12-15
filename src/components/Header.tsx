"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { WenacoHorizontalLogo } from "./WenacoLogo";

const links = [
  ["Approach", "approach"],
  ["Skills", "services"],
  ["Projects", "projects"],
  ["CTF", "ctf"],
  ["Certificates", "certificates"],
];

export default function Header({
  onOpenTerminal,
}: {
  onOpenTerminal?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const lightStart =
        document.getElementById("services")?.getBoundingClientRect().top ??
        Infinity;
      const footer =
        document.getElementById("footer")?.getBoundingClientRect().top ??
        Infinity;
      setLight(lightStart < 70 && footer > 70);

      let current = "";
      for (const [, id] of links) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <
          window.innerHeight * 0.55
        ) {
          current = id;
        }
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === "Tab") {
        const elements = [
          menuButton.current,
          ...Array.from(menu.current?.querySelectorAll("a") ?? []),
        ].filter(Boolean) as HTMLElement[];
        const i = elements.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        elements[
          (i + (e.shiftKey ? -1 : 1) + elements.length) % elements.length
        ]?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <>
      <header
        className={`header ${light && !open ? "on-light" : ""} ${open ? "menu-open" : ""}`}
      >
        <Link href="#home" className="wordmark-logo" aria-label="Wenaco home">
          <WenacoHorizontalLogo className="h-9 w-auto" />
        </Link>
        <div className="header-actions">
          {onOpenTerminal && (
            <button
              type="button"
              onClick={onOpenTerminal}
              className="outline-button"
              title="Open interactive CLI shell (~)"
            >
              CLI
            </button>
          )}
          <a href="#footer" className="outline-button">
            Contact
          </a>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <nav
        className={`side-nav ${light ? "on-light" : ""}`}
        aria-label="Page sections"
      >
        {links.map(([name, id]) => (
          <a
            key={id}
            href={`#${id}`}
            className={active === id ? "active" : ""}
          >
            <span>{name}</span>
            <i />
          </a>
        ))}
      </nav>

      {open && (
        <nav
          id="mobile-menu"
          ref={menu}
          className="mobile-menu"
          aria-label="Mobile navigation"
        >
          {links.map(([name, id], i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              <small>0{i + 1}</small>
              {name}
              <span>→</span>
            </a>
          ))}
          <a href="#footer" onClick={() => setOpen(false)}>
            <small>06</small>
            Contact
            <span>→</span>
          </a>
          <p>
            Shahzod Islomov (@wenaco) — Full-Stack Engineer, Penetration Tester &amp;
            Bug Hunter.
          </p>
        </nav>
      )}
    </>
  );
}

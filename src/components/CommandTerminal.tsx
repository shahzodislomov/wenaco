"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, X } from "lucide-react";
import { CERTIFICATES, CTF_RESULTS, PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
  onJumpSection: (id: string) => void;
}

interface LogEntry {
  id: number;
  command?: string;
  output: string[];
}

const SECTION_TARGETS = [
  "home",
  "problem",
  "approach",
  "services",
  "projects",
  "ctf",
  "certificates",
  "footer",
];

export function CommandTerminal({
  open,
  onClose,
  onJumpSection,
}: CommandTerminalProps) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<LogEntry[]>([
    {
      id: 0,
      output: [
        "wenaco@portfolio:~$ interactive shell ready",
        'Type "help" for commands: whoami, certs, projects, ctf, goto <section>, clear',
      ],
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, ...args] = trimmed.toLowerCase().split(/\s+/);
    let output: string[] = [];

    switch (cmd) {
      case "help":
        output = [
          "whoami          -> identity, role, CTF teams & bug hunter VDP examples",
          "certs           -> verified certifications & pro labs",
          "projects        -> featured engineering & security builds",
          "ctf             -> HolyElite & movrax60 CTF rankings",
          `goto <section>  -> jump to: ${SECTION_TARGETS.join(", ")}`,
          "clear           -> clear terminal buffer",
        ];
        break;
      case "whoami":
        output = [
          `${PROFILE.name} (${PROFILE.handle} / ${PROFILE.altHandle})`,
          `Role: ${PROFILE.title}`,
          `Teams: ${PROFILE.ctfTeams.join(" & ")}`,
          `Base: ${PROFILE.location}`,
          `Disclosure: ${PROFILE.disclosureHighlight}`,
          `Contact: ${PROFILE.email} | ${PROFILE.github}`,
        ];
        break;
      case "certs":
        output = CERTIFICATES.map(
          (c) => `[${c.code}] ${c.title} (${c.issuer}, ${c.date}) — ${c.credentialId}`,
        );
        break;
      case "projects":
        output = PROJECTS.map(
          (p) => `* ${p.title} [${p.stack.slice(0, 3).join(", ")}] — ${p.tagline}`,
        );
        break;
      case "ctf":
        output = CTF_RESULTS.map(
          (r) => `${r.event} | ${r.team} (${r.handle}) | Rank: ${r.rank} | Solves: ${r.solves}`,
        );
        break;
      case "goto": {
        const target = args[0];
        if (target && SECTION_TARGETS.includes(target)) {
          onJumpSection(target);
          onClose();
          return;
        }
        output = [
          `Unknown section "${target ?? ""}". Try: ${SECTION_TARGETS.join(", ")}`,
        ];
        break;
      }
      case "clear":
        setEntries([]);
        return;
      default:
        output = [`Command not found: ${cmd}. Type "help" for available commands.`];
    }

    setEntries((prev) => [...prev, { id: nextId.current++, command: trimmed, output }]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive portfolio terminal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#6e9fa8]/40 bg-[#0b181d] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#112228] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#6e9fa8]">
            <Terminal className="h-3.5 w-3.5" />
            <span>wenaco@portfolio — zsh</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="rounded p-1 text-[#9fb3b6] transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 space-y-3 overflow-y-auto p-4 font-mono text-xs leading-relaxed">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command && (
                <div className="text-[#6e9fa8]">
                  <span className="text-[#8ba1a5]">$ </span>
                  {entry.command}
                </div>
              )}
              {entry.output.map((line, i) => (
                <div key={i} className="text-[#eceeee]">
                  {line}
                </div>
              ))}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-[#0d1c22] px-4 py-3 font-mono text-xs"
        >
          <span className="text-[#6e9fa8]">wenaco:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help | whoami | certs | projects | goto certificates"
            className="w-full bg-transparent text-[#eceeee] placeholder-[#6c8287] focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}

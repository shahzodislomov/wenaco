"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Award, Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Trophy } from "lucide-react";
import Header from "./Header";
import Experience from "./Experience";
import Motion from "./Motion";
import PixelArt from "./PixelArt";
import { WenacoMark } from "./WenacoLogo";
import { ProjectModal } from "./ProjectModal";
import { CertificateModal } from "./CertificateModal";
import { CommandTerminal } from "./CommandTerminal";
import {
  CERTIFICATES,
  CTF_RESULTS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILLS,
  type CertificateItem,
  type ProjectItem,
} from "@/data/portfolio";

const PROCESS_STEPS = [
  {
    title: "Engineer.",
    copy: "worked as Frontend Developer at TenzorSoft (2026) — shipping enterprise React, Next.js, and TypeScript interfaces, integrating third-party APIs, and partnering with QA.",
  },
  {
    title: "Hunt.",
    copy: "Bug Hunter & Penetration Tester (2025–Present) — responsible disclosures across Vulnerability Disclosure Programs including NASA VDP and BorgWarner VDP.",
  },
  {
    title: "Emulate.",
    copy: "Red Team & Offensive Labs on Hack The Box, Portswigger CyberWarFare Labs — Active Directory, Kerberos, AD CS, C2 operations, and DevOps (CPTS, CJCA, CRTA, CSF).",
  },
  {
    title: "Ship.",
    copy: "Full-stack & security systems built end-to-end — Burp-MCP, VulnTrack, zero-knowledge DELE.TO (AES-256-GCM), EduCRM, and interactive 3D WebGL work.",
  },
];

const CAPABILITIES = [
  {
    kind: "intelligence" as const,
    tag: "Frontend",
    title: "Frontend & WebGL",
    copy: SKILLS[0].items.join(" · "),
  },
  {
    kind: "twin" as const,
    tag: "Backend",
    title: "Backend & Data",
    copy: SKILLS[1].items.join(" · "),
  },
  {
    kind: "strategy" as const,
    tag: "Security",
    title: "Offensive Security",
    copy: SKILLS[2].items.slice(0, 6).join(" · "),
  },
  {
    kind: "build" as const,
    tag: "Bug Hunter",
    title: "VDP & Tooling",
    copy: "Responsible disclosures (NASA VDP, BorgWarner VDP) · Python & Bash automation · Cloud IAM (AWS/Azure/GCP).",
  },
];

export default function HomeClient() {
  const [projectFilter, setProjectFilter] = useState("All");
  const [certFilter, setCertFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const filteredProjects = useMemo(() => {
    if (projectFilter === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === projectFilter);
  }, [projectFilter]);

  const filteredCerts = useMemo(() => {
    if (certFilter === "All") return CERTIFICATES;
    return CERTIFICATES.filter((c) => c.kind === certFilter);
  }, [certFilter]);

  return (
    <>
      <Header onOpenTerminal={() => setTerminalOpen(true)} />
      <Experience />
      <Motion />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <main id="main">
        {/* 7 Scroll Chapters driven by 3d-design's voxel palm & terrain keyframes */}
        <div className="chapters">
          <section className="chapter hero" id="home">
            <div className="chapter-copy">
              <h1>
                {PROFILE.name},
                <br />
                built as @{PROFILE.handle}.
              </h1>
              <p>
                {PROFILE.title} &amp; Bug Hunter — building resilient web
                applications and finding vulnerabilities across programs including{" "}
                <strong>NASA VDP</strong> and <strong>BorgWarner VDP</strong>.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="outline-button !mt-0" href="#certificates">
                  Certificates <span>→</span>
                </a>
                <a className="outline-button !mt-0" href="#projects">
                  Projects <span>→</span>
                </a>
              </div>
            </div>
            <a href="#problem" className="scroll-cue">
              Scroll
              <i />
            </a>
          </section>

          <section id="problem" className="chapter problem">
            <div className="chapter-copy">
              <span className="label">About me</span>
              <h2>
                Built from the inside out.
                <br />
                Tested from the outside in.
              </h2>
              <p>
                Based in {PROFILE.location}, I work across full-stack
                engineering and offensive security — combining React, Next.js,
                Node.js, and Nest.js with hands-on penetration testing across web
                apps, APIs, and Active Directory.
              </p>
              <p>
                Trained at Astrum IT Academy and self-directed through Hack The
                Box &amp; CyberWarFare Labs (CPTS, CJCA, Puppet, CRTA, CSF).
              </p>
            </div>
          </section>

          <section className="chapter beliefs">
            <div className="chapter-copy">
              <span className="label">What drives the work</span>
              <div className="belief-list">
                <p>
                  Code teaches where bugs hide.
                  <span>
                    {" "}
                    Understanding state, auth flows, and databases sharpens
                    every security review.
                  </span>
                </p>
                <p>
                  Security belongs in architecture.
                  <span>
                    {" "}
                    Zero-knowledge crypto, strict schemas, and least-privilege
                    boundaries from day one.
                  </span>
                </p>
                <p>
                  Responsible bug hunting matters.
                  <span>
                    {" "}
                    Actionable PoCs and clear remediation across VDPs like NASA
                    VDP and BorgWarner VDP.
                  </span>
                </p>
                <p>
                  Compete to stay sharp.
                  <span>
                    {" "}
                    International CTFs with HolyElite and movrax60 under
                    wenaco / w3nac0.
                  </span>
                </p>
              </div>
            </div>
          </section>

          {PROCESS_STEPS.map((step, i) => (
            <section
              className="chapter process"
              id={i === 0 ? "approach" : `step-${i + 1}`}
              key={step.title}
            >
              <div className="chapter-copy">
                <span className="label">
                  Track record<b>0{i + 1}</b>
                </span>
                <h2>{step.title}</h2>
                <p>{step.copy}</p>
              </div>
            </section>
          ))}
        </div>

        {/* Light Section 1: Capabilities & Stack */}
        <section id="services" className="capabilities light-section">
          <div className="section-heading reveal">
            <span className="label">Capabilities</span>
            <h2>
              Engineering, security and WebGL,
              <br />
              working as one system.
            </h2>
          </div>

          <div className="capability-grid">
            {CAPABILITIES.map((cap) => (
              <article tabIndex={0} className="capability-card" key={cap.kind}>
                <span className="category">{cap.tag}</span>
                <PixelArt kind={cap.kind} />
                <div className="capability-copy">
                  <h3>{cap.title}</h3>
                  <p>{cap.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Light Section 2: Selected Projects & Experience */}
        <section id="projects" className="ventures light-section">
          <div className="venture-top">
            <div className="venture-copy reveal">
              <span className="label">Selected work</span>
              <h2>
                Security tooling &amp; full-stack systems built from scratch.
              </h2>
              <p>
                From custom Kotlin/Python Burp Suite MCP servers and
                vulnerability trackers to zero-knowledge encrypted sharing and
                interactive 3D interfaces.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["All", "Security Tooling", "Full-Stack", "3D & Creative"].map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setProjectFilter(tab)}
                      className={`px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                        projectFilter === tab
                          ? "bg-[#142a32] text-[#f4f4f4]"
                          : "border border-[#142a32]/25 text-[#142a32] hover:bg-[#142a32]/10"
                      }`}
                    >
                      {tab}
                    </button>
                  ),
                )}
              </div>
            </div>
            <PixelArt kind="ventures" className="venture-art" />
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex flex-col justify-between bg-white p-6 text-left transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#596d73]">
                    <span>{project.category}</span>
                    <span>{project.status}</span>
                  </div>
                  <h3 className="mt-3 flex items-center justify-between text-xl font-medium tracking-tight text-[#142528]">
                    <span>{project.title}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-45 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#59584f]">
                    {project.tagline}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#142528]/15 px-2 py-0.5 font-mono text-[10px] text-[#3c4d52]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          {/* Experience & Education summary row */}
          <div className="mt-14 grid gap-4 border-t border-[#142528]/15 pt-10 md:grid-cols-2">
            {EXPERIENCE.map((item) => (
              <div key={item.id} className="bg-white/75 p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#596d73]">
                  <span>{item.category}</span>
                  <span>{item.dates}</span>
                </div>
                <h3 className="mt-2 text-lg font-medium text-[#142528]">
                  {item.role} — {item.org}
                </h3>
                <p className="mt-2 text-sm text-[#59584f]">{item.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div key={edu.title} className="bg-white/60 p-5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#596d73]">
                  Education · {edu.dates}
                </span>
                <h3 className="mt-1 text-base font-medium text-[#142528]">
                  {edu.title} — {edu.place}
                </h3>
                <p className="mt-1 text-xs text-[#59584f]">{edu.notes}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Light Sticky Section: CTF Teams (HolyElite & movrax60) + Adaptive SVG Logo */}
        <section className="leadership" id="ctf">
          <div className="leadership-sticky">
            <div className="leadership-copy">
              <span className="label">CTF &amp; Red Team</span>
              <h2>HolyElite · movrax60</h2>
              <p>
                I compete in international Capture-The-Flag events as{" "}
                <strong>wenaco</strong> / <strong>w3nac0</strong> alongside{" "}
                <strong>HolyElite</strong> and <strong>movrax60</strong>,
                focusing on web exploitation, Active Directory, forensics, and
                practical adversary simulation.
              </p>

              <div className="mt-6 space-y-3">
                {CTF_RESULTS.map((ctf) => (
                  <div
                    key={ctf.event}
                    className="border border-[#142528]/15 bg-white p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-medium text-[#142528]">
                        <Trophy className="h-4 w-4 text-[#F02035]" />
                        {ctf.event}
                      </span>
                      <span className="font-mono text-[11px] text-[#596d73]">
                        {ctf.dates}
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-[#3c3c36]">
                      <span>Team: {ctf.team}</span>
                      <span>Rank: {ctf.rank}</span>
                      <span>Solves: {ctf.solves}</span>
                      <span>Score: {ctf.points}</span>
                    </div>
                  </div>
                ))}
              </div>

              <span className="profile-note">
                {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center p-6 text-[#142528]">
              <WenacoMark showWordmark className="h-[340px] w-auto max-w-full sm:h-[420px]" />
            </div>
          </div>
        </section>

        {/* Light Section 3: Verified Certificates */}
        <section id="certificates" className="research light-section">
          <div className="section-heading reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label">Verified credentials</span>
              <h2>Certifications &amp; CTF honors.</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", "Certification", "Pro Lab", "CTF Honor"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCertFilter(tab)}
                  className={`px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition ${
                    certFilter === tab
                      ? "bg-[#142a32] text-[#f4f4f4]"
                      : "border border-[#142a32]/25 text-[#142a32] hover:bg-[#142a32]/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 px-[var(--gutter)] pb-24 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCerts.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group overflow-hidden border border-[#142528]/12 bg-white text-left transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                {cert.image ? (
                  <div className="relative h-44 w-full overflow-hidden bg-[#112228]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-3 top-3 bg-[#112228]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#eceeee]">
                      {cert.kind}
                    </span>
                  </div>
                ) : (
                  <div className="flex h-44 w-full items-center justify-between bg-[#112228] px-6 text-[#eceeee]">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#6e9fa8]">
                        {cert.issuer}
                      </span>
                      <div className="mt-1 text-3xl font-semibold">{cert.code}</div>
                    </div>
                    <Award className="h-9 w-9 text-[#F02035]" />
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#596d73]">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-medium text-[#142528] group-hover:text-[#0f3d47]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 truncate font-mono text-[11px] text-[#59584f]">
                    ID: {cert.credentialId}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Dark Footer */}
      <footer id="footer">
        <div className="closing">
          <h2>
            Need an engineer who understands both the architecture and how
            attackers think?
          </h2>
          <a href={`mailto:${PROFILE.email}`} className="solid-button cream">
            Email Shahzod <span>→</span>
          </a>
        </div>

        <div className="footer-grid">
          <div>
            <span className="label">Wenaco</span>
            <p>
              {PROFILE.name}.
              <br />
              Full-Stack Engineer &amp; Penetration Tester.
            </p>
            <small>{PROFILE.disclosureHighlight}</small>
          </div>

          <div>
            <span className="label">Explore</span>
            <a href="#approach">Track record</a>
            <a href="#services">Capabilities</a>
            <a href="#projects">Projects</a>
            <a href="#ctf">CTF (HolyElite · movrax60)</a>
            <a href="#certificates">Certificates</a>
          </div>

          <div>
            <span className="label">Connect</span>
            <a
              href={`mailto:${PROFILE.email}`}
              className="!inline-flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>
            <div className="mb-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 border border-[#d0dddd26] px-2.5 py-1 font-mono text-[11px] text-[#c4cccc] transition hover:border-white hover:text-white"
              >
                {emailCopied ? (
                  <Check className="h-3 w-3 text-[#6e9fa8]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>{emailCopied ? "Copied" : "Copy email"}</span>
              </button>
            </div>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="!inline-flex items-center gap-2"
            >
              <Phone className="h-4 w-4" />
              <span>{PROFILE.phone}</span>
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="!inline-flex items-center gap-2"
            >
              <Github className="h-4 w-4" />
              <span>github.com/shahzodislomov</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="!inline-flex items-center gap-2"
            >
              <Linkedin className="h-4 w-4" />
              <span>linkedin.com/in/shahzodislomov</span>
            </a>
            <p className="location mt-2 flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span>{PROFILE.location}</span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-[#eceeee]">
          <WenacoMark showWordmark className="h-36 w-auto" />
        </div>

        <div className="copyright">
          © {new Date().getFullYear()} {PROFILE.name} (@{PROFILE.handle}). Built with
          Next.js &amp; Three.js.
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
      <CommandTerminal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onJumpSection={jumpToSection}
      />
    </>
  );
}

# Wenaco 3D Portfolio — Shahzod Islomov

Interactive 3D portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Three.js**.

## Features

- **Real-time 3D Server Hall & Sculptural Corridor**: Scroll-driven walkthrough where server rack status lamps shift from standby crimson to live cyber-lime/cyan, paired with a pointer-tracked flashlight beam and chapter monoliths.
- **Interactive Controls**: Toggle pointer flashlight (`Beam`), corridor illumination (`Flood`), or open the interactive CLI shell (`~` / `CLI` button) to inspect credentials, projects, and jump across sections.
- **Verified Credentials & Lightbox Previews**: Interactive modal previews for CPTS, CJCA, CSF, HTB Mini Pro Labs: Puppet, CRTA, and CTF honors (HTB Holmes 2026, HTB Cyber Apocalypse 2026, Pointer Overflow CTF 2026).
- **Accessible & Motion-Aware**: Respects `prefers-reduced-motion` and degrades gracefully if WebGL is unavailable.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

import { describe, expect, it } from "vitest";
import {
  CERTIFICATES,
  CHAPTERS,
  CTF_RESULTS,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from "../data/portfolio";
import { clamp, lerp } from "../lib/webgl";

describe("portfolio data integrity", () => {
  it("contains verified identity, CTF teams, and VDP examples", () => {
    expect(PROFILE.name).toBe("Shahzod Islomov");
    expect(PROFILE.handle).toBe("wenaco");
    expect(PROFILE.email).toContain("@");
    expect(PROFILE.ctfTeams).toEqual(expect.arrayContaining(["HolyElite", "movrax60"]));
    expect(PROFILE.disclosureHighlight).toContain("NASA VDP");
    expect(PROFILE.disclosureHighlight).toContain("BorgWarner VDP");
  });

  it("defines unique chapter IDs matching navigation", () => {
    const ids = CHAPTERS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("certificates");
    expect(ids).toContain("projects");
  });

  it("includes all core certifications and projects", () => {
    const codes = CERTIFICATES.map((c) => c.code);
    expect(codes).toEqual(expect.arrayContaining(["CPTS", "CJCA", "CSF", "CRTA", "PUPPET"]));
    expect(PROJECTS.length).toBeGreaterThanOrEqual(6);
    expect(EXPERIENCE.length).toBeGreaterThanOrEqual(3);
    expect(CTF_RESULTS.length).toBeGreaterThanOrEqual(3);
  });
});

describe("webgl math helpers", () => {
  it("clamps and interpolates values accurately", () => {
    expect(clamp(1.5, 0, 1)).toBe(1);
    expect(clamp(-2, 0, 1)).toBe(0);
    expect(lerp(0, 10, 0.25)).toBe(2.5);
  });
});

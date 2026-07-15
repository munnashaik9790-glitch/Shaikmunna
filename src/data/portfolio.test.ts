import { describe, expect, it } from "vitest";
import {
  ACHIEVEMENTS,
  EXPERIENCE,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  STATS,
  TESTIMONIALS,
  TIMELINE,
} from "./portfolio";

describe("portfolio data", () => {
  it("exposes core profile fields", () => {
    expect(PROFILE.name).toBe("Shaik Munna");
    expect(PROFILE.email).toMatch(/@/);
    expect(PROFILE.rotatingRoles.length).toBeGreaterThan(1);
  });

  it("has nav links that all point to in-page anchors", () => {
    expect(NAV_LINKS.length).toBeGreaterThan(0);
    for (const link of NAV_LINKS) {
      expect(link.href.startsWith("#")).toBe(true);
      expect(link.label.length).toBeGreaterThan(0);
    }
  });

  it("has a home and contact nav target", () => {
    const hrefs = NAV_LINKS.map((l) => l.href);
    expect(hrefs).toContain("#home");
    expect(hrefs).toContain("#contact");
  });

  it("has non-empty timeline entries with points", () => {
    expect(TIMELINE.length).toBe(3);
    for (const item of TIMELINE) {
      expect(item.period).not.toBe("");
      expect(item.points.length).toBeGreaterThan(0);
    }
  });

  it("groups skills with at least one skill each", () => {
    expect(SKILL_GROUPS.length).toBeGreaterThanOrEqual(5);
    for (const group of SKILL_GROUPS) {
      expect(group.skills.length).toBeGreaterThan(0);
    }
  });

  it("lists experience with roles and bullet points", () => {
    expect(EXPERIENCE.length).toBe(2);
    for (const job of EXPERIENCE) {
      expect(job.company).not.toBe("");
      expect(job.points.length).toBeGreaterThan(0);
    }
  });

  it("has projects each with tech and features", () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(4);
    for (const project of PROJECTS) {
      expect(project.tech.length).toBeGreaterThan(0);
      expect(project.features.length).toBeGreaterThan(0);
    }
  });

  it("has numeric stats", () => {
    expect(STATS.length).toBe(4);
    for (const stat of STATS) {
      expect(typeof stat.value).toBe("number");
      expect(stat.value).toBeGreaterThan(0);
    }
  });

  it("has achievements and testimonials", () => {
    expect(ACHIEVEMENTS.length).toBeGreaterThan(0);
    expect(TESTIMONIALS.length).toBeGreaterThan(0);
    for (const t of TESTIMONIALS) {
      expect(t.quote.length).toBeGreaterThan(0);
    }
  });
});

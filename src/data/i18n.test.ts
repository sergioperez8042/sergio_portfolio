import { describe, expect, it } from "vitest";
import { content, LANGS } from "./i18n";

describe("portfolio section translations", () => {
  it.each(LANGS)("provides services and honest skill levels in %s", (lang) => {
    const t = content[lang];
    expect(t.services.items).toHaveLength(4);
    expect(t.skills.bars.map(({ value }) => value)).toEqual([92, 88, 85, 80, 90]);
    expect(t.skills.note).toBeTruthy();
    expect(t.hero.portraitAlt).toContain("Sergio");
    expect(t.works.viewAll).toBeTruthy();
  });
});

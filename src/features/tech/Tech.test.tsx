import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { content } from "@/data/i18n";
import { Tech } from "./Tech";

vi.mock("@/lib/i18n/LangProvider", () => ({ useTranslation: () => ({ t: {
  ...content.es,
  tech: { ...content.es.tech, cats: [...content.es.tech.cats, content.es.tech.cats[0]] },
} }) }));

describe("Tech", () => {
  it("deduplicates technology names and labels self-assessed meters", () => {
    render(<Tech />);
    expect(screen.getAllByText("React", { exact: true })).toHaveLength(1);
    expect(screen.getByText(content.es.skills.note)).toBeInTheDocument();
    expect(screen.getAllByRole("meter")).toHaveLength(5);
    for (const skill of content.es.skills.bars) {
      const meter = screen.getByRole("meter", { name: skill.name });
      expect(meter).toHaveAttribute("aria-valuenow", String(skill.value));
      expect(meter).toHaveAttribute("aria-valuemin", "0");
      expect(meter).toHaveAttribute("aria-valuemax", "100");
    }
  });
});

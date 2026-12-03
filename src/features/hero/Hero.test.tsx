import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LangProvider } from "@/lib/i18n/LangProvider";
import { Hero } from "./Hero";
vi.mock("@/components/effects/ParticlesBackground", () => ({ ParticlesBackground: () => null }));
describe("portrait hero", () => {
  it("leads with the real name, portrait and existing social links", () => {
    render(<LangProvider><Hero /></LangProvider>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Sergio Rodríguez");
    expect(screen.getByRole("img", { name: /Sergio Rodríguez/ })).toHaveAttribute("src", expect.stringContaining("me.png"));
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/sergioperez8042");
  });
});

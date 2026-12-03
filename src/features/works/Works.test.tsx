import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LangProvider } from "@/lib/i18n/LangProvider";
import { Works } from "./Works";

describe("project gallery", () => {
  it("shows the five public projects with previews plus two private client projects", () => {
    render(<LangProvider><Works /></LangProvider>);
    expect(screen.getAllByRole("article")).toHaveLength(7);
    expect(screen.getAllByText("Cliente privado")).toHaveLength(2);
    expect(screen.getAllByRole("img")).toHaveLength(5);
    expect(screen.getByRole("link", { name: /Ver todos/i })).toHaveAttribute("href", "https://github.com/sergioperez8042");
  });
});

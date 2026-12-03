import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { LangProvider } from "@/lib/i18n/LangProvider";
import { Navbar } from "./Navbar";

describe("responsive navigation", () => {
  beforeEach(() => localStorage.clear());
  it("opens the menu and Escape closes it and restores toggle focus", () => {
    render(<LangProvider><Navbar /></LangProvider>);
    const toggle = screen.getByRole("button", { name: "Abrir menú" });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const menu = document.getElementById("mobile-menu")!;
    const link = within(menu).getByRole("link", { name: "Sobre mí" });
    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
    expect(document.getElementById("mobile-menu")).not.toBeInTheDocument();
  });
  it("closes after selecting a mobile destination", () => {
    render(<LangProvider><Navbar /></LangProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    fireEvent.click(within(document.getElementById("mobile-menu")!).getByRole("link", { name: "Proyectos" }));
    expect(screen.getByRole("button", { name: "Abrir menú" })).toHaveAttribute("aria-expanded", "false");
  });
});

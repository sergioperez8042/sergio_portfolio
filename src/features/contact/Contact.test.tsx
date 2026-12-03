import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { content, type Lang } from "@/data/i18n";
import { Contact } from "./Contact";

const mocks = vi.hoisted(() => ({
  lang: "es" as Lang,
  status: "idle",
  handleChange: vi.fn(),
  handleSubmit: vi.fn((event: { preventDefault: () => void }) => event.preventDefault()),
  hook: vi.fn(),
}));
vi.mock("@/lib/i18n/LangProvider", () => ({ useTranslation: () => ({ t: content[mocks.lang] }) }));
vi.mock("./useContactForm", () => ({ useContactForm: (options: unknown) => {
  mocks.hook(options);
  return { form: { name: "Sergio", email: "test@example.com", message: "Hello" }, status: mocks.status, handleChange: mocks.handleChange, handleSubmit: mocks.handleSubmit };
} }));

describe("Contact markup", () => {
  beforeEach(() => { vi.clearAllMocks(); mocks.lang = "es"; mocks.status = "idle"; });
  it.each(["es", "en"] as const)("keeps labelled fields and hook wiring in %s", (lang) => {
    mocks.lang = lang;
    render(<Contact />);
    const c = content[lang].contact;
    expect(screen.getByLabelText(c.form.name)).toHaveValue("Sergio");
    expect(screen.getByLabelText(c.form.email)).toHaveAttribute("type", "email");
    expect(screen.getByLabelText(c.form.message)).toHaveValue("Hello");
    fireEvent.change(screen.getByLabelText(c.form.name), { target: { value: "New name" } });
    expect(mocks.handleChange).toHaveBeenCalledOnce();
    const intent = screen.getByRole("button", { name: c.intents[0] });
    fireEvent.click(intent);
    expect(intent).toHaveAttribute("aria-pressed", "true");
    expect(mocks.hook).toHaveBeenLastCalledWith({ intent: c.intents[0] });
    fireEvent.submit(screen.getByLabelText(c.form.name).closest("form")!);
    expect(mocks.handleSubmit).toHaveBeenCalledOnce();
    expect(screen.getByRole("link", { name: "8042sergi@gmail.com" })).toHaveAttribute("href", "mailto:8042sergi@gmail.com");
  });
  it("disables submission while sending", () => {
    mocks.status = "submitting";
    render(<Contact />);
    expect(screen.getByRole("button", { name: content.es.contact.form.sending })).toBeDisabled();
  });
});

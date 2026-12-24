import { describe, expect, it } from "vitest";
import { colorForName, initialsFrom, normalize, splitHighlight } from "./text.ts";

describe("text helpers", () => {
  it("normalizes accents and casing in pt-BR", () => {
    expect(normalize("João Pedro")).toBe("joao pedro");
    expect(normalize("Ação & Reação")).toBe("acao & reacao");
  });

  it("extracts initials skipping Portuguese particles", () => {
    expect(initialsFrom("Maria da Silva")).toBe("MS");
    expect(initialsFrom("João")).toBe("JO");
    expect(initialsFrom("   ")).toBe("?");
  });

  it("returns deterministic avatar colors for the same name", () => {
    const first = colorForName("Gustavo Godoy");
    const second = colorForName("Gustavo Godoy");
    expect(first).toBe(second);
    expect(first).toMatch(/^#/);
  });

  it("highlights accent-insensitive query matches", () => {
    const parts = splitHighlight("Oi João, tudo bem?", "joao");
    expect(parts.some((p) => p.match && p.text === "João")).toBe(true);
    expect(parts.map((p) => p.text).join("")).toBe("Oi João, tudo bem?");
  });
});

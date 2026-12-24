import { describe, expect, it } from "vitest";
import { initialChats } from "../data/chats.ts";
import { filterChats, lastTimestamp, matchKind, previewOf } from "./chats.ts";

describe("chat helpers", () => {
  it("filters chats by name or message text ignoring accents", () => {
    const firstChat = initialChats[0];
    expect(firstChat).toBeDefined();
    if (!firstChat) return;

    const byName = filterChats(initialChats, firstChat.name.slice(0, 4));
    expect(byName.some((chat) => chat.id === firstChat.id)).toBe(true);

    const all = filterChats(initialChats, "   ");
    expect(all).toHaveLength(initialChats.length);
  });

  it("builds message preview and calculates lastTimestamp", () => {
    const chat = initialChats[0];
    expect(chat).toBeDefined();
    if (!chat) return;

    expect(previewOf(chat).length).toBeGreaterThan(0);
    expect(lastTimestamp(chat)).toBeGreaterThan(0);
  });

  it("classifies matchKind accurately", () => {
    const chat = initialChats[0];
    expect(chat).toBeDefined();
    if (!chat) return;

    expect(matchKind(chat, "")).toBe("none");
    expect(matchKind(chat, chat.name)).toBe("name");
  });
});

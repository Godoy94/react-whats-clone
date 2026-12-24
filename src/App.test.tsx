import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App.tsx";
import { initialChats } from "./data/chats.ts";

describe("Whats Clone App", () => {
  it("renders conversation list and opens a chat on click", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 1, name: /Whats Clone/i }),
    ).toBeInTheDocument();

    const firstChat = initialChats[0];
    expect(firstChat).toBeDefined();
    if (!firstChat) return;

    const chatButton = screen.getByRole("button", {
      name: new RegExp(firstChat.name, "i"),
    });
    await user.click(chatButton);

    expect(screen.getByRole("heading", { name: firstChat.name })).toBeInTheDocument();
  });

  it("sends a new message inside an opened conversation", async () => {
    const user = userEvent.setup();
    render(<App />);

    const firstChat = initialChats[0];
    if (!firstChat) return;

    await user.click(
      screen.getByRole("button", { name: new RegExp(firstChat.name, "i") }),
    );

    const textarea = screen.getByRole("textbox", { name: /Mensagem/i });
    await user.type(textarea, "Mensagem de teste automatizado{Enter}");

    expect(
      screen.getAllByText(/Mensagem de teste automatizado/i).length,
    ).toBeGreaterThan(0);
  });

  it("filters conversations using the sidebar search input", async () => {
    const user = userEvent.setup();
    render(<App />);

    const searchInput = screen.getByRole("textbox", { name: /Pesquisar|Buscar/i });
    await user.type(searchInput, "termo-inexistente-xyz");

    expect(screen.getByText(/0 conversas encontradas/i)).toBeInTheDocument();
  });
});

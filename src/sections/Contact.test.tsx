import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Contact } from "./Contact";

describe("Contact section", () => {
  it("shows validation errors for all fields on empty submit", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.click(screen.getByRole("button", { name: /send message/i }));

    const alerts = screen.getAllByRole("alert");
    expect(alerts).toHaveLength(4);
    expect(screen.getByText("Subject is required")).toBeInTheDocument();
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("clears errors and confirms on valid submit", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByPlaceholderText("Name"), "Munna");
    await user.type(screen.getByPlaceholderText("Email"), "munna@example.com");
    await user.type(screen.getByPlaceholderText("Subject"), "Project inquiry");
    await user.type(screen.getByPlaceholderText("Message"), "I would love to collaborate with you.");
    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.queryAllByRole("alert")).toHaveLength(0);
    expect(screen.getByRole("status")).toHaveTextContent(/thanks for reaching out/i);
    expect(screen.getByPlaceholderText("Name")).toHaveValue("");
  });
});

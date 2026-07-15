import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("shows validation errors and does not submit when empty", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getAllByRole("alert")).toHaveLength(3);
  });

  it("submits valid input and resets the form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Name"), "Munna");
    await user.type(screen.getByLabelText("Email"), "munna@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello, I would love to connect with you.");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Munna",
      email: "munna@example.com",
      message: "Hello, I would love to connect with you.",
    });
    expect(screen.getByRole("status")).toHaveTextContent("Thanks for reaching out!");
    expect(screen.getByLabelText("Name")).toHaveValue("");
  });

  it("clears errors after a successful submission", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<ContactForm onSubmit={onSubmit} />);

    await user.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getAllByRole("alert")).toHaveLength(3);

    await user.type(screen.getByLabelText("Name"), "Munna");
    await user.type(screen.getByLabelText("Email"), "munna@example.com");
    await user.type(screen.getByLabelText("Message"), "This is a long enough message.");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.queryAllByRole("alert")).toHaveLength(0);
  });
});

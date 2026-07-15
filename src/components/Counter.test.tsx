import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Counter } from "./Counter";

describe("Counter", () => {
  it("renders the initial value", () => {
    render(<Counter initial={5} />);
    expect(screen.getByLabelText("count")).toHaveTextContent("5");
  });

  it("increments and decrements by the step", async () => {
    const user = userEvent.setup();
    render(<Counter initial={0} step={2} />);

    await user.click(screen.getByLabelText("increment"));
    expect(screen.getByLabelText("count")).toHaveTextContent("2");

    await user.click(screen.getByLabelText("decrement"));
    expect(screen.getByLabelText("count")).toHaveTextContent("0");
  });

  it("does not go below the minimum", async () => {
    const user = userEvent.setup();
    render(<Counter initial={0} min={0} />);

    await user.click(screen.getByLabelText("decrement"));
    expect(screen.getByLabelText("count")).toHaveTextContent("0");
  });

  it("does not exceed the maximum", async () => {
    const user = userEvent.setup();
    render(<Counter initial={9} max={10} step={5} />);

    await user.click(screen.getByLabelText("increment"));
    expect(screen.getByLabelText("count")).toHaveTextContent("10");
  });

  it("resets to the initial value", async () => {
    const user = userEvent.setup();
    render(<Counter initial={3} />);

    await user.click(screen.getByLabelText("increment"));
    await user.click(screen.getByLabelText("reset"));
    expect(screen.getByLabelText("count")).toHaveTextContent("3");
  });
});

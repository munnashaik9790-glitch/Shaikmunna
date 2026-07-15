import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the header and sections", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shaik Munna");
    expect(screen.getByText(/2\.9\+ years/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "16 Skills" })).toBeInTheDocument();
    expect(screen.getByLabelText("contact form")).toBeInTheDocument();
  });
});

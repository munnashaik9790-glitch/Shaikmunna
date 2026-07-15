import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SectionHeading } from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders eyebrow and title", () => {
    render(<SectionHeading eyebrow="About" title="My journey" />);
    expect(screen.getByText("About")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "My journey" })).toBeInTheDocument();
  });

  it("renders an optional subtitle", () => {
    render(<SectionHeading eyebrow="Skills" title="Stack" subtitle="Tools I use" />);
    expect(screen.getByText("Tools I use")).toBeInTheDocument();
  });

  it("omits the subtitle when not provided", () => {
    render(<SectionHeading eyebrow="Contact" title="Reach out" />);
    expect(screen.queryByText("Tools I use")).not.toBeInTheDocument();
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillList } from "./SkillList";

describe("SkillList", () => {
  it("renders an empty state when there are no skills", () => {
    render(<SkillList skills={[]} />);
    expect(screen.getByText("No skills to show yet.")).toBeInTheDocument();
  });

  it("renders a pluralized heading and all skills", () => {
    render(<SkillList skills={["React.js", "CSS"]} />);
    expect(screen.getByRole("heading")).toHaveTextContent("2 Skills");
    expect(screen.getAllByRole("listitem")).toHaveLength(2);
  });

  it("uses a singular heading for one skill", () => {
    render(<SkillList skills={["React.js"]} />);
    expect(screen.getByRole("heading")).toHaveTextContent("1 Skill");
  });

  it("assigns slug-based test ids", () => {
    render(<SkillList skills={["Tailwind CSS"]} />);
    expect(screen.getByTestId("skill-tailwind-css")).toHaveTextContent("Tailwind CSS");
  });
});

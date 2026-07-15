import { describe, expect, it } from "vitest";
import { capitalize, pluralize, slugify, titleCase, truncate } from "./format";

describe("capitalize", () => {
  it("capitalizes the first letter and lowercases the rest", () => {
    expect(capitalize("hELLO")).toBe("Hello");
  });

  it("returns an empty string for empty input", () => {
    expect(capitalize("")).toBe("");
  });

  it("handles single characters", () => {
    expect(capitalize("a")).toBe("A");
  });
});

describe("titleCase", () => {
  it("capitalizes each word", () => {
    expect(titleCase("frontend developer")).toBe("Frontend Developer");
  });

  it("collapses extra whitespace", () => {
    expect(titleCase("  react   js  ")).toBe("React Js");
  });

  it("returns empty string for whitespace only", () => {
    expect(titleCase("   ")).toBe("");
  });
});

describe("truncate", () => {
  it("returns the original text when short enough", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  it("truncates and appends an ellipsis", () => {
    expect(truncate("hello world", 5)).toBe("hell…");
  });

  it("trims trailing whitespace before the ellipsis", () => {
    expect(truncate("ab cdef", 4)).toBe("ab…");
  });

  it("returns just an ellipsis when maxLength is 1", () => {
    expect(truncate("hello", 1)).toBe("…");
  });

  it("throws for negative maxLength", () => {
    expect(() => truncate("hello", -1)).toThrow(RangeError);
  });
});

describe("pluralize", () => {
  it("uses the singular form for a count of 1", () => {
    expect(pluralize(1, "Skill")).toBe("1 Skill");
  });

  it("appends an s by default for other counts", () => {
    expect(pluralize(3, "Skill")).toBe("3 Skills");
  });

  it("uses an explicit plural form when provided", () => {
    expect(pluralize(2, "person", "people")).toBe("2 people");
  });

  it("handles zero", () => {
    expect(pluralize(0, "item")).toBe("0 items");
  });
});

describe("slugify", () => {
  it("lowercases and hyphenates", () => {
    expect(slugify("React.js")).toBe("react-js");
  });

  it("strips leading and trailing separators", () => {
    expect(slugify("  Tailwind CSS!  ")).toBe("tailwind-css");
  });

  it("collapses multiple non-alphanumeric characters", () => {
    expect(slugify("a  &&  b")).toBe("a-b");
  });
});

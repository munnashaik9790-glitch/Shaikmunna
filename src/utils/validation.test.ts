import { describe, expect, it } from "vitest";
import { isValidEmail, validateContact } from "./validation";

describe("isValidEmail", () => {
  it.each(["a@b.co", "user.name@example.com", "x+tag@sub.domain.org"])(
    "accepts valid email %s",
    (email) => {
      expect(isValidEmail(email)).toBe(true);
    },
  );

  it.each(["", "plainaddress", "missing@domain", "@nolocal.com", "a b@c.com"])(
    "rejects invalid email %s",
    (email) => {
      expect(isValidEmail(email)).toBe(false);
    },
  );

  it("trims surrounding whitespace", () => {
    expect(isValidEmail("  user@example.com  ")).toBe(true);
  });
});

describe("validateContact", () => {
  const valid = {
    name: "Munna",
    email: "munna@example.com",
    message: "Hello there, I would like to connect.",
  };

  it("passes for fully valid input", () => {
    const result = validateContact(valid);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("requires a name", () => {
    const result = validateContact({ ...valid, name: "  " });
    expect(result.valid).toBe(false);
    expect(result.errors.name).toBe("Name is required");
  });

  it("enforces a minimum name length", () => {
    const result = validateContact({ ...valid, name: "M" });
    expect(result.errors.name).toBe("Name must be at least 2 characters");
  });

  it("requires an email", () => {
    const result = validateContact({ ...valid, email: "" });
    expect(result.errors.email).toBe("Email is required");
  });

  it("flags an invalid email", () => {
    const result = validateContact({ ...valid, email: "nope" });
    expect(result.errors.email).toBe("Email is invalid");
  });

  it("requires a message", () => {
    const result = validateContact({ ...valid, message: "" });
    expect(result.errors.message).toBe("Message is required");
  });

  it("enforces a minimum message length", () => {
    const result = validateContact({ ...valid, message: "too short" });
    expect(result.errors.message).toBe("Message must be at least 10 characters");
  });

  it("collects multiple errors at once", () => {
    const result = validateContact({ name: "", email: "", message: "" });
    expect(Object.keys(result.errors)).toHaveLength(3);
  });
});

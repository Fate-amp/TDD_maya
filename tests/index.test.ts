import { describe, it, expect } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("Tests for sayHello function with different values", () => {
  it("should return 'Hello bob' when called with 'bob' as an argument", () => {
    const r = sayHello("bob");
    expect(r).toBe("Hello bob");
  });
  it("should return an error if called with a boolean value", () => {
    expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringErr);
  });
  it.each([
    [12, "a number"],
    [true, "boolean"],
    [null, "null was passed"],
    [{ name: "bob" }, "an object"],
    [["bob", "mary"], "an array"],
  ])(
    "throws error when %s is passed (%s)",
    (input: unknown, _description: string) => {
      expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringErr);
    },
  );
});

import { describe, it, expect } from "vitest";
import { createUser } from "../src/user";
import { ERROR_MESSAGES } from "../src/assets/error-messages.js";

describe("user functions", () => {
  it("should return a user matching the provided details", () => {
    const user = createUser({
      avatar: "avatar.png",
      email: "maya@example.com",
      name: "Maya",
    });

    expect(user).toMatchObject({
      avatar: "avatar.png",
      email: "maya@example.com",
      name: "Maya",
    });
  });

  it("should return the user's name", () => {
    const user = createUser({
      avatar: "avatar.png",
      email: "maya@example.com",
      name: "Maya",
    });

    expect(user.name).toBe("Maya");
  });

  it("should return a user equal to the provided details", () => {
    expect(
      createUser({
        avatar: "avatar.png",
        email: "maya@example.com",
        name: "Maya",
      }),
    ).toEqual({
      avatar: "avatar.png",
      email: "maya@example.com",
      name: "Maya",
    });
  });

  it("should include the domain separator in the user's email", () => {
    const user = createUser({
      avatar: "avatar.png",
      email: "maya@example.com",
      name: "Maya",
    });

    expect(user.email).toContain("@");
  });

  it("should reject an invalid email", () => {
    expect(() =>
      createUser({
        avatar: "avatar.png",
        email: "not-an-email",
        name: "Maya",
      }),
    ).toThrow(ERROR_MESSAGES.emailError);
  });
});
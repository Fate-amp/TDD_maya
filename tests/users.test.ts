import { describe, it, expect } from "vitest";
import { createUser } from "../src/user";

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
});
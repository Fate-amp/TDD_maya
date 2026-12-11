import { describe, it, expect } from "vitest";
import { createPost } from "../src/post";

describe("post functions", () => {
  it("should create a post with the default title", () => {
    const post = createPost("Maya");

    expect(post.title).toBe("Hello world");
  });
});
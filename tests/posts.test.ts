import { describe, it, expect } from "vitest";
import { createPost, getPostbyAuthor } from "../src/post";

describe("post functions", () => {
  it("should create a post with the default title", () => {
    const post = createPost("Maya");

    expect(post.title).toBe("Hello world");
  });

  it("should return a post with the expected content", () => {
    const post = createPost("Noah");

    expect(post).toMatchObject({
      title: "Hello world",
      body: "Hello world",
      tags: [],
    });
  });

  it("should return null when the author has no posts", () => {
    expect(getPostbyAuthor("Unknown author")).toBeNull();
  });

  it("should include the author's post title", () => {
    createPost("Ava");

    expect(getPostbyAuthor("Ava")).toContain("Hello world");
  });

  it("should return all post titles equal to the expected list", () => {
    createPost("Eli");

    expect(getPostbyAuthor("Eli")).toEqual(["Hello world"]);
  });
});
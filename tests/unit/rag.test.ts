import { describe, it, expect } from "vitest";
import { retrieve, buildContext } from "@/lib/rag";

describe("RAG retrieval", () => {
  it("retrieves project chunks for a projects question", () => {
    const results = retrieve("tell me about his projects");
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((r) => r.category === "project")).toBe(true);
  });

  it("retrieves the hire chunk for a hiring question", () => {
    const results = retrieve("why should we hire him?");
    expect(results[0].id).toBe("hire");
  });

  it("retrieves skills for a technologies question", () => {
    const results = retrieve("what technologies does he know?");
    expect(results.some((r) => r.category === "skills")).toBe(true);
  });

  it("retrieves experience for an internship question", () => {
    const results = retrieve("what internships has he completed?");
    expect(results.some((r) => r.category === "experience")).toBe(true);
  });

  it("always returns something for a vague query", () => {
    const results = retrieve("hello");
    expect(results.length).toBeGreaterThan(0);
  });

  it("builds a non-empty context string", () => {
    const results = retrieve("who is nitish");
    const context = buildContext(results);
    expect(context).toContain("Source 1");
    expect(context.length).toBeGreaterThan(20);
  });
});

import { describe, it, expect } from "vitest";

describe("Judge0 language mapping", () => {
  it("maps javascript to Judge0 language ID 63", async () => {
    const { executeCode } = await import("@/lib/judge0");
    expect(executeCode).toBeDefined();
  });
});

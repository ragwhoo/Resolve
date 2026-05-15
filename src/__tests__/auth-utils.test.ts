import { describe, it, expect, vi } from "vitest";

vi.mock("next/server", () => ({
  NextResponse: {
    json: vi.fn((data: unknown, init?: ResponseInit) => {
      const body = JSON.stringify(data);
      return {
        json: () => Promise.resolve(data),
        status: init?.status ?? 200,
      };
    }),
  },
}));

vi.mock("@/lib/auth", () => ({
  auth: vi.fn(),
}));

describe("requireAuth", () => {
  it("returns 401 response when user is null", async () => {
    const { requireAuth } = await import("@/lib/auth-utils");
    const result = requireAuth(null);
    expect(result).not.toBeNull();
    const body = await result!.json();
    expect(body).toEqual({ error: "Unauthorized" });
  });

  it("returns null when user exists", async () => {
    const { requireAuth } = await import("@/lib/auth-utils");
    const result = requireAuth({ id: "user-1" });
    expect(result).toBeNull();
  });
});

describe("requireAdmin", () => {
  it("returns 403 when user is null", async () => {
    const { requireAdmin } = await import("@/lib/auth-utils");
    const result = requireAdmin(null);
    expect(result).not.toBeNull();
    expect((await result!.json()).error).toBe("Forbidden");
  });

  it("returns 403 when user is not admin", async () => {
    const { requireAdmin } = await import("@/lib/auth-utils");
    const result = requireAdmin({ id: "user-1", role: "USER" });
    expect(result).not.toBeNull();
    expect((await result!.json()).error).toBe("Forbidden");
  });

  it("returns null when user is admin", async () => {
    const { requireAdmin } = await import("@/lib/auth-utils");
    const result = requireAdmin({ id: "user-1", role: "ADMIN" });
    expect(result).toBeNull();
  });
});

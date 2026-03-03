import { describe, it, expect, beforeEach, vi } from "vitest";
import { appRouter } from "../routers";
import type { TrpcContext } from "../_core/context";

function createTestContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "test",
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: { protocol: "https", headers: {} } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Embedding Router", () => {
  let ctx: TrpcContext;

  beforeEach(() => {
    ctx = createTestContext();
  });

  it("should create embedding successfully", async () => {
    const caller = appRouter.createCaller(ctx);
    const result = await caller.embedding.create({
      text: "Test requirement for ATM withdrawal",
      metadata: { source: "requirement", type: "functional" },
    });

    expect(result).toHaveProperty("id");
    expect(result).toHaveProperty("text");
    expect(result).toHaveProperty("embedding");
    expect(Array.isArray(result.embedding)).toBe(true);
  });

  it("should search embeddings successfully", async () => {
    const caller = appRouter.createCaller(ctx);
    const result = await caller.embedding.search({
      query: "ATM withdrawal process",
      limit: 5,
    });

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeLessThanOrEqual(5);
  });

  it("should list embeddings successfully", async () => {
    const caller = appRouter.createCaller(ctx);
    const result = await caller.embedding.list({
      limit: 10,
      offset: 0,
    });

    expect(result).toHaveProperty("embeddings");
    expect(result).toHaveProperty("total");
    expect(Array.isArray(result.embeddings)).toBe(true);
  });

  it("should delete embedding successfully", async () => {
    const caller = appRouter.createCaller(ctx);
    const result = await caller.embedding.delete({
      id: "test-embedding-id",
    });

    expect(result).toHaveProperty("success");
    expect(result.success).toBe(true);
  });
});

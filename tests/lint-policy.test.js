import { expect, it, vi } from "vitest";

const unusedVariable = "lint should reject this";

vi.mock("../lib/database");

it("uses a real matcher", () => {
  expect(true).toBe(true);
});

it("must fail without an assertion", () => {});

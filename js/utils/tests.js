import { describe, it, expect } from "vitest";
import { calculateTotalCookingTime } from "./calculateTotalCookingTime.js";

describe("calculateTotalCookingTime", () => {
  it("adds two positive numbers correctly", () => {
    const result = calculateTotalCookingTime(10, 20);
    expect(result).toBe(30);
  });

  it("returns 0 when both values are 0", () => {
    const result = calculateTotalCookingTime(0, 0);
    expect(result).toBe(0);
  });

  it("treats negative values as zero", () => {
    const result = calculateTotalCookingTime(-5, 20);
    expect(result).toBe(20); // -5 devient 0
  });

  it("returns 0 for non-numeric inputs", () => {
    const r1 = calculateTotalCookingTime("10", 20); // string -> 0
    const r2 = calculateTotalCookingTime(null, 15); // null -> 0
    const r3 = calculateTotalCookingTime(undefined, 15); // undefined -> 0
    const r4 = calculateTotalCookingTime(); // missing args -> 0

    expect(r1).toBe(0);
    expect(r2).toBe(0);
    expect(r3).toBe(0);
    expect(r4).toBe(0);
  });
});

import { describe, it, expect } from "vitest";
import { formatRecipeTitle } from "./formatRecipeTitle.js";

describe("formatRecipeTitle", () => {
  it("capitalizes the first letter of each word", () => {
    const result = formatRecipeTitle("chocolate cake");
    expect(result).toBe("Chocolate Cake");
  });

  it("handles all lowercase input", () => {
    const result = formatRecipeTitle("apple pie");
    expect(result).toBe("Apple Pie");
  });

  it("handles all uppercase input", () => {
    const result = formatRecipeTitle("BANANA BREAD");
    expect(result).toBe("Banana Bread");
  });

  it("handles mixed case input", () => {
    const result = formatRecipeTitle("cHoCoLaTe cHiPs");
    expect(result).toBe("Chocolate Chips");
  });

  it("returns empty string when argument is empty or missing", () => {
    expect(formatRecipeTitle("")).toBe("");
    expect(formatRecipeTitle()).toBe("");
  });

  it("handles multiple spaces between words", () => {
    const result = formatRecipeTitle("  chocolate    mousse   cake ");
    expect(result).toBe("Chocolate Mousse Cake");
  });
});

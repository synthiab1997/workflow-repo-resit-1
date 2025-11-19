import { describe, it, expect } from "vitest";
import { createTitle } from "./createTitle.js";
import { CONFIG } from "../config.js";

describe("createTitle", () => {
  it("returns 'title | siteTitle' when a valid title is provided", () => {
    const result = createTitle("Dashboard");
    expect(result).toBe(`Dashboard | ${CONFIG.siteTitle}`);
  });

  it("trims extra spaces in title", () => {
    const result = createTitle("   Recipes   ");
    expect(result).toBe(`Recipes | ${CONFIG.siteTitle}`);
  });

  it("returns site title when title is empty", () => {
    expect(createTitle("")).toBe(CONFIG.siteTitle);
  });

  it("returns site title when title is missing", () => {
    expect(createTitle()).toBe(CONFIG.siteTitle);
  });

  it("returns site title when input is not a string", () => {
    expect(createTitle(123)).toBe(CONFIG.siteTitle);
    expect(createTitle(null)).toBe(CONFIG.siteTitle);
    expect(createTitle(undefined)).toBe(CONFIG.siteTitle);
  });
});

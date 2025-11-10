import { describe, it, expect } from "vitest";
import { cn } from "../utils";

describe("cn", () => {
  it("should merge class names correctly", () => {
    expect(cn("class1", "class2")).toBe("class1 class2");
  });

  it("should handle conditional classes", () => {
    const condition1 = false;
    const condition2 = true;
    expect(
      cn("base", condition1 && "conditional", condition2 && "included")
    ).toBe("base included");
  });

  it("should handle undefined and null", () => {
    expect(cn("base", undefined, null, "other")).toBe("base other");
  });

  it("should merge tailwind classes correctly", () => {
    expect(cn("px-2 py-1", "px-4")).toBe("py-1 px-4");
  });

  it("should handle arrays of classes", () => {
    expect(cn(["class1", "class2"])).toBe("class1 class2");
  });

  it("should handle objects with boolean values", () => {
    expect(
      cn({
        class1: true,
        class2: false,
        class3: true,
      })
    ).toBe("class1 class3");
  });

  it("should handle empty input", () => {
    expect(cn()).toBe("");
  });

  it("should handle complex tailwind merge cases", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("should merge multiple conflicting tailwind classes", () => {
    expect(cn("p-4 px-2", "py-3")).toBe("p-4 px-2 py-3");
  });

  it("should handle mixed input types", () => {
    expect(
      cn("base", ["array1", "array2"], { object: true, skip: false }, "end")
    ).toBe("base array1 array2 object end");
  });
});

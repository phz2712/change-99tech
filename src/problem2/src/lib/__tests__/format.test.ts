import { describe, it, expect } from "vitest";
import { formatBalance, formatUSD } from "../format";

describe("formatBalance", () => {
  it("should format integer numbers correctly", () => {
    expect(formatBalance(1000)).toBe("1,000");
  });

  it("should format decimal numbers with up to 6 decimal places", () => {
    expect(formatBalance(1.123456)).toBe("1.123456");
  });

  it("should trim unnecessary trailing zeros", () => {
    expect(formatBalance(1.5)).toBe("1.5");
  });

  it("should handle zero correctly", () => {
    expect(formatBalance(0)).toBe("0");
  });

  it("should format large numbers with commas", () => {
    expect(formatBalance(1234567.89)).toBe("1,234,567.89");
  });

  it("should format small decimal numbers", () => {
    expect(formatBalance(0.000001)).toBe("0.000001");
  });

  it("should handle numbers with more than 6 decimals by rounding", () => {
    const result = formatBalance(1.1234567);
    expect(result).toBe("1.123457");
  });

  it("should format negative numbers", () => {
    expect(formatBalance(-100.5)).toBe("-100.5");
  });

  it("should format very large numbers", () => {
    expect(formatBalance(1000000000)).toBe("1,000,000,000");
  });
});

describe("formatUSD", () => {
  it("should format USD with 2 decimal places", () => {
    expect(formatUSD(100)).toBe("$100.00");
  });

  it("should format decimal amounts", () => {
    expect(formatUSD(99.99)).toBe("$99.99");
  });

  it("should format large amounts with commas", () => {
    expect(formatUSD(1234567.89)).toBe("$1,234,567.89");
  });

  it("should format zero correctly", () => {
    expect(formatUSD(0)).toBe("$0.00");
  });

  it("should round to 2 decimal places", () => {
    expect(formatUSD(10.999)).toBe("$11.00");
  });

  it("should format negative amounts", () => {
    expect(formatUSD(-50.5)).toBe("-$50.50");
  });

  it("should format cents correctly", () => {
    expect(formatUSD(0.99)).toBe("$0.99");
  });

  it("should always show 2 decimal places even for whole numbers", () => {
    expect(formatUSD(1000)).toBe("$1,000.00");
  });

  it("should format small fractional amounts", () => {
    expect(formatUSD(0.01)).toBe("$0.01");
  });
});

import { describe, it, expect } from "vitest";
import {
  calculateExchangeRate,
  calculateReceiveAmount,
  isValidExchange,
} from "../exchange";

describe("calculateExchangeRate", () => {
  it("should calculate exchange rate correctly", () => {
    const priceMap = new Map([
      ["BTC", 50000],
      ["ETH", 3000],
    ]);

    const rate = calculateExchangeRate("BTC", "ETH", priceMap);
    expect(rate).toBe("16.666667");
  });

  it("should return null when fromCurrency is missing", () => {
    const priceMap = new Map([
      ["BTC", 50000],
      ["ETH", 3000],
    ]);

    const rate = calculateExchangeRate("", "ETH", priceMap);
    expect(rate).toBeNull();
  });

  it("should return null when toCurrency is missing", () => {
    const priceMap = new Map([
      ["BTC", 50000],
      ["ETH", 3000],
    ]);

    const rate = calculateExchangeRate("BTC", "", priceMap);
    expect(rate).toBeNull();
  });

  it("should return null when priceMap is empty", () => {
    const priceMap = new Map();

    const rate = calculateExchangeRate("BTC", "ETH", priceMap);
    expect(rate).toBeNull();
  });

  it("should return null when fromPrice is not in map", () => {
    const priceMap = new Map([["ETH", 3000]]);

    const rate = calculateExchangeRate("BTC", "ETH", priceMap);
    expect(rate).toBeNull();
  });

  it("should return null when toPrice is not in map", () => {
    const priceMap = new Map([["BTC", 50000]]);

    const rate = calculateExchangeRate("BTC", "ETH", priceMap);
    expect(rate).toBeNull();
  });

  it("should calculate rate for same currency (should be 1)", () => {
    const priceMap = new Map([["BTC", 50000]]);

    const rate = calculateExchangeRate("BTC", "BTC", priceMap);
    expect(rate).toBe("1.000000");
  });

  it("should handle decimal prices correctly", () => {
    const priceMap = new Map([
      ["USDT", 1],
      ["USDC", 0.9995],
    ]);

    const rate = calculateExchangeRate("USDT", "USDC", priceMap);
    expect(parseFloat(rate!)).toBeCloseTo(1.0005, 4);
  });
});

describe("calculateReceiveAmount", () => {
  it("should calculate receive amount correctly", () => {
    const result = calculateReceiveAmount(1, 50000, 3000);
    expect(result).toBeCloseTo(16.6667, 4);
  });

  it("should handle zero fromAmount", () => {
    const result = calculateReceiveAmount(0, 50000, 3000);
    expect(result).toBe(0);
  });

  it("should calculate with decimal amounts", () => {
    const result = calculateReceiveAmount(0.5, 50000, 3000);
    expect(result).toBeCloseTo(8.3333, 4);
  });

  it("should handle large amounts", () => {
    const result = calculateReceiveAmount(100, 50000, 3000);
    expect(result).toBeCloseTo(1666.6667, 4);
  });

  it("should calculate correctly when prices are equal", () => {
    const result = calculateReceiveAmount(10, 1000, 1000);
    expect(result).toBe(10);
  });

  it("should handle inverse rate", () => {
    const result = calculateReceiveAmount(1, 3000, 50000);
    expect(result).toBeCloseTo(0.06, 2);
  });
});

describe("isValidExchange", () => {
  it("should return true for valid inputs", () => {
    expect(isValidExchange("BTC", "ETH", "1.5")).toBe(true);
  });

  it("should return false when from is empty", () => {
    expect(isValidExchange("", "ETH", "1.5")).toBe(false);
  });

  it("should return false when to is empty", () => {
    expect(isValidExchange("BTC", "", "1.5")).toBe(false);
  });

  it("should return false when amount is empty", () => {
    expect(isValidExchange("BTC", "ETH", "")).toBe(false);
  });

  it("should return false when amount is zero", () => {
    expect(isValidExchange("BTC", "ETH", "0")).toBe(false);
  });

  it("should return false when amount is negative", () => {
    expect(isValidExchange("BTC", "ETH", "-1")).toBe(false);
  });

  it("should return false when amount is not a number", () => {
    expect(isValidExchange("BTC", "ETH", "abc")).toBe(false);
  });

  it("should return true for decimal amounts", () => {
    expect(isValidExchange("BTC", "ETH", "0.001")).toBe(true);
  });

  it("should return true for large amounts", () => {
    expect(isValidExchange("BTC", "ETH", "1000000")).toBe(true);
  });
});

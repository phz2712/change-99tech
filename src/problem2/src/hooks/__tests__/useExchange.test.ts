import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useExchange } from "../useExchange";

describe("useExchange", () => {
  let initialWallet: Map<string, number>;
  let priceMap: Map<string, number>;

  beforeEach(() => {
    initialWallet = new Map([
      ["BTC", 1],
      ["ETH", 10],
      ["USDT", 50000],
    ]);

    priceMap = new Map([
      ["BTC", 50000],
      ["ETH", 3000],
      ["USDT", 1],
    ]);
  });

  it("should initialize with correct values", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    expect(result.current.result).toBeNull();
    expect(result.current.wallet.get("BTC")).toBe(1);
    expect(result.current.wallet.get("ETH")).toBe(10);
    expect(result.current.wallet.get("USDT")).toBe(50000);
  });

  it("should calculate exchange correctly", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "0.5");
    });

    expect(result.current.result).not.toBeNull();
    expect(result.current.result?.error).toBeUndefined();
    expect(result.current.result?.receiveAmount).toBeCloseTo(8.3333, 4);
    expect(result.current.result?.remainingBalance).toBe(0.5);
  });

  it("should update wallet balances after successful exchange", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "0.5");
    });

    expect(result.current.wallet.get("BTC")).toBe(0.5);
    expect(result.current.wallet.get("ETH")).toBeCloseTo(18.3333, 4);
  });

  it("should return error for insufficient balance", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "2");
    });

    expect(result.current.result?.error).toBeDefined();
    expect(result.current.result?.error).toContain("Insufficient balance");
  });

  it("should not update wallet on error", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "2");
    });

    expect(result.current.wallet.get("BTC")).toBe(1);
    expect(result.current.wallet.get("ETH")).toBe(10);
  });

  it("should return error for invalid amount", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "-1");
    });

    expect(result.current.result?.error).toBe("Invalid amount");
  });

  it("should return error for zero amount", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "0");
    });

    expect(result.current.result?.error).toBe("Invalid amount");
  });

  it("should return error for non-numeric amount", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "abc");
    });

    expect(result.current.result?.error).toBe("Invalid amount");
  });

  it("should return error for currency not in wallet", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("ADA", "BTC", "1");
    });

    expect(result.current.result?.error).toContain("No ADA in wallet");
  });

  it("should return error when price data not available", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "UNKNOWN", "0.1");
    });

    expect(result.current.result?.error).toBe("Price data not available");
  });

  it("should reset result", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "0.5");
    });

    expect(result.current.result).not.toBeNull();

    act(() => {
      result.current.reset();
    });

    expect(result.current.result).toBeNull();
  });

  it("should handle exchange with empty strings", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      const exchangeResult = result.current.exchange("", "ETH", "1");
      expect(exchangeResult).toBeNull();
    });
  });

  it("should handle exchange with empty price map", () => {
    const emptyPriceMap = new Map();
    const { result } = renderHook(() =>
      useExchange(initialWallet, emptyPriceMap)
    );

    act(() => {
      const exchangeResult = result.current.exchange("BTC", "ETH", "0.5");
      expect(exchangeResult).toBeNull();
    });
  });

  it("should handle multiple consecutive exchanges", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    act(() => {
      result.current.exchange("BTC", "ETH", "0.3");
    });

    expect(result.current.wallet.get("BTC")).toBeCloseTo(0.7, 10);

    act(() => {
      result.current.exchange("BTC", "USDT", "0.2");
    });

    expect(result.current.wallet.get("BTC")).toBeCloseTo(0.5, 10);
    expect(result.current.wallet.get("USDT")).toBeCloseTo(60000, 2);
  });

  it("should accumulate target currency balance", () => {
    const { result } = renderHook(() => useExchange(initialWallet, priceMap));

    const initialETH = result.current.wallet.get("ETH")!;

    act(() => {
      result.current.exchange("BTC", "ETH", "0.1");
    });

    const firstExchangeETH = result.current.wallet.get("ETH")!;

    act(() => {
      result.current.exchange("BTC", "ETH", "0.1");
    });

    const secondExchangeETH = result.current.wallet.get("ETH")!;

    expect(secondExchangeETH).toBeGreaterThan(firstExchangeETH);
    expect(firstExchangeETH).toBeGreaterThan(initialETH);
  });
});

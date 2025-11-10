import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import { fetchAllExchangeRates, getTokenIcon } from "../currency";

vi.mock("axios");

describe("fetchAllExchangeRates", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should fetch exchange rates successfully", async () => {
    const mockData = [
      { currency: "BTC", date: "2024-01-01", price: 50000 },
      { currency: "ETH", date: "2024-01-01", price: 3000 },
    ];

    vi.mocked(axios.get).mockResolvedValue({ data: mockData });

    const result = await fetchAllExchangeRates();

    expect(axios.get).toHaveBeenCalledWith(
      "https://interview.switcheo.com/prices.json"
    );
    expect(result).toEqual(mockData);
  });

  it("should throw error when request fails", async () => {
    const mockError = new Error("Network error");
    vi.mocked(axios.get).mockRejectedValue(mockError);

    await expect(fetchAllExchangeRates()).rejects.toThrow("Network error");
  });

  it("should handle empty response", async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: [] });

    const result = await fetchAllExchangeRates();

    expect(result).toEqual([]);
  });
});

describe("getTokenIcon", () => {
  const baseUrl =
    "https://raw.githubusercontent.com/Switcheo/token-icons/c884d9c223e70c70efae3ece3dc9eaffba28ca56/tokens";

  it("should return correct icon URL for regular currency", () => {
    const result = getTokenIcon("BTC");
    expect(result).toBe(`${baseUrl}/BTC.svg`);
  });

  it("should handle STRD special case", () => {
    const result = getTokenIcon("STRD");
    expect(result).toBe(`${baseUrl}/STRD.svg`);
  });

  it("should handle RATOM special case", () => {
    const result = getTokenIcon("RATOM");
    expect(result).toBe(`${baseUrl}/rATOM.svg`);
  });

  it("should handle ST prefixed tokens", () => {
    const result = getTokenIcon("STATOM");
    expect(result).toBe(`${baseUrl}/stATOM.svg`);
  });

  it("should handle lowercase ST prefix", () => {
    const result = getTokenIcon("STETH");
    expect(result).toBe(`${baseUrl}/stETH.svg`);
  });

  it("should handle ETH", () => {
    const result = getTokenIcon("ETH");
    expect(result).toBe(`${baseUrl}/ETH.svg`);
  });

  it("should handle USDT", () => {
    const result = getTokenIcon("USDT");
    expect(result).toBe(`${baseUrl}/USDT.svg`);
  });

  it("should handle empty string", () => {
    const result = getTokenIcon("");
    expect(result).toBe(`${baseUrl}/.svg`);
  });
});

import axios from "axios";
import type { ExchangeRates } from "./type";

export async function fetchAllExchangeRates(): Promise<ExchangeRates> {
  const res = await axios.get("https://interview.switcheo.com/prices.json");
  return res.data;
}

const specialCases: Record<string, string> = {
  STRD: "STRD",
  RATOM: "rATOM",
};
export function getTokenIcon(currency: string): string {
  const icon =
    specialCases[currency] ||
    (currency.startsWith("ST") ? `st${currency.slice(2)}` : currency);

  return `https://raw.githubusercontent.com/Switcheo/token-icons/c884d9c223e70c70efae3ece3dc9eaffba28ca56/tokens/${icon}.svg`;
}

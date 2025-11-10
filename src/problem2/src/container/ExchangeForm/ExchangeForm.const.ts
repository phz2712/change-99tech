import type { WalletBalance } from "./ExchangeForm.model";

export const MOCK_WALLET: WalletBalance[] = [
  { currency: "BLUR", amount: 1250.5 },
  { currency: "ETH", amount: 5.234 },
  { currency: "USD", amount: 10000 },
  { currency: "USDC", amount: 5000 },
  { currency: "USDT", amount: 3500.75 },
  { currency: "WBTC", amount: 0.5 },
  { currency: "bNEO", amount: 150 },
  { currency: "BUSD", amount: 2000 },
  { currency: "DAI", amount: 1500.25 },
  { currency: "LUNA", amount: 800 },
];

export const MOCK_WALLET_MAP = new Map<string, number>(
  MOCK_WALLET.map((w) => [w.currency, w.amount])
);

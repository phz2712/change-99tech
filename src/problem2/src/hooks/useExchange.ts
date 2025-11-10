import { useState, useCallback } from "react";
import { calculateReceiveAmount } from "@/lib/exchange";
import type { ExchangeResult } from "../container/ExchangeForm/ExchangeForm.model";

export function useExchange(
  initialWallet: Map<string, number>,
  priceMap: Map<string, number>
) {
  const [result, setResult] = useState<ExchangeResult | null>(null);
  const [wallet, setWallet] = useState<Map<string, number>>(initialWallet);

  const calculateExchange = useCallback(
    (from: string, to: string, sellAmount: string): ExchangeResult | null => {
      if (!from || !to || !sellAmount || !priceMap.size) {
        return null;
      }

      const amount = parseFloat(sellAmount);
      if (isNaN(amount) || amount <= 0) {
        return {
          receiveAmount: 0,
          remainingBalance: 0,
          error: "Invalid amount",
        };
      }

      const walletBalance = wallet.get(from);
      if (walletBalance === undefined) {
        return {
          receiveAmount: 0,
          remainingBalance: 0,
          error: `No ${from} in wallet`,
        };
      }

      if (walletBalance < amount) {
        return {
          receiveAmount: 0,
          remainingBalance: walletBalance,
          error: `Insufficient balance. Available: ${walletBalance}`,
        };
      }

      const fromPrice = priceMap.get(from);
      const toPrice = priceMap.get(to);

      if (!fromPrice || !toPrice) {
        return {
          receiveAmount: 0,
          remainingBalance: walletBalance,
          error: "Price data not available",
        };
      }

      const receiveAmount = calculateReceiveAmount(amount, fromPrice, toPrice);
      const remainingBalance = walletBalance - amount;

      return { receiveAmount, remainingBalance };
    },
    [wallet, priceMap]
  );

  const exchange = useCallback(
    (from: string, to: string, amount: string) => {
      const exchangeResult = calculateExchange(from, to, amount);
      setResult(exchangeResult);

      if (exchangeResult && !exchangeResult.error) {
        setWallet((prevWallet) => {
          const newWallet = new Map(prevWallet);
          newWallet.set(from, exchangeResult.remainingBalance);
          const currentToBalance = newWallet.get(to) ?? 0;
          newWallet.set(to, currentToBalance + exchangeResult.receiveAmount);
          return newWallet;
        });
      }

      return exchangeResult;
    },
    [calculateExchange]
  );

  const reset = useCallback(() => {
    setResult(null);
  }, []);

  return { result, exchange, reset, wallet };
}

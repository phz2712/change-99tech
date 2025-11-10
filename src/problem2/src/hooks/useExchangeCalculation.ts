import { useMemo } from "react";
import { formatBalance } from "@/lib/format";
import { calculateReceiveAmount } from "@/lib/exchange";

interface UseExchangeCalculationProps {
  from: string;
  to: string;
  amount: string;
  priceMap: Map<string, number>;
}

export function useExchangeCalculation({
  from,
  to,
  amount,
  priceMap,
}: UseExchangeCalculationProps) {
  const receiveAmount = useMemo(() => {
    if (!from || !to || !amount || !priceMap.size) {
      return "0.00";
    }

    const sellAmount = parseFloat(amount);
    if (isNaN(sellAmount) || sellAmount <= 0) {
      return "0.00";
    }

    const fromPrice = priceMap.get(from);
    const toPrice = priceMap.get(to);

    if (!fromPrice || !toPrice) {
      return "0.00";
    }

    const calculated = calculateReceiveAmount(sellAmount, fromPrice, toPrice);
    return formatBalance(calculated);
  }, [from, to, amount, priceMap]);

  return { receiveAmount };
}

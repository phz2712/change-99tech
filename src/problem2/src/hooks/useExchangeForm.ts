import { useState, useEffect, useMemo, useCallback } from "react";

interface UseExchangeFormProps {
  priceMap: Map<string, number>;
  isLoading: boolean;
  reset: () => void;
}

export function useExchangeForm({
  priceMap,
  isLoading,
  reset,
}: UseExchangeFormProps) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    if (priceMap.size > 0 && !from && !to) {
      const currencies = Array.from(priceMap.keys());
      if (currencies.length >= 2) {
        setFrom(currencies[0]);
        setTo(currencies[1]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  const allCurrencies = useMemo(() => Array.from(priceMap.keys()), [priceMap]);

  const handleFromChange = useCallback(
    (value: string) => {
      setFrom(value);
      reset();
    },
    [reset]
  );

  const handleToChange = useCallback(
    (value: string) => {
      setTo(value);
      reset();
    },
    [reset]
  );

  const handleAmountChange = useCallback(
    (value: string) => {
      setAmount(value);
      reset();
    },
    [reset]
  );

  const handleSwap = useCallback(() => {
    setFrom(to);
    setTo(from);
    reset();
  }, [from, to, reset]);

  return {
    from,
    to,
    amount,
    allCurrencies,
    handleFromChange,
    handleToChange,
    handleAmountChange,
    handleSwap,
  };
}

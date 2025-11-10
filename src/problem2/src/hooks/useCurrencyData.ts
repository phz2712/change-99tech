import { useMemo } from "react";
import useSWR from "swr";
import { fetchAllExchangeRates } from "@/services/currency";
import type { Datum } from "@/services/type";

export function useCurrencyData() {
  const {
    data: exchangeRates,
    isLoading,
    error,
  } = useSWR("exchangeRates", fetchAllExchangeRates);

  const priceMap = useMemo(() => {
    if (!exchangeRates || !Array.isArray(exchangeRates)) {
      return new Map<string, number>();
    }

    const map = new Map<string, number>();
    const latestDates = new Map<string, Date>();

    // Group by currency and get the latest price (most recent date)
    exchangeRates.forEach((item: Datum) => {
      const itemDate = new Date(item.date);
      const existingDate = latestDates.get(item.currency);

      if (!existingDate || itemDate > existingDate) {
        map.set(item.currency, item.price);
        latestDates.set(item.currency, itemDate);
      }
    });

    return map;
  }, [exchangeRates]);

  return { priceMap, isLoading, error };
}

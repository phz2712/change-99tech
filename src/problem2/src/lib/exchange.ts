export function calculateExchangeRate(
  fromCurrency: string,
  toCurrency: string,
  priceMap: Map<string, number>
): string | null {
  if (!fromCurrency || !toCurrency || !priceMap.size) return null;

  const fromPrice = priceMap.get(fromCurrency);
  const toPrice = priceMap.get(toCurrency);

  if (!fromPrice || !toPrice) return null;

  const rate = fromPrice / toPrice;
  return rate.toFixed(6);
}

export function calculateReceiveAmount(
  fromAmount: number,
  fromPrice: number,
  toPrice: number
): number {
  return (fromAmount * fromPrice) / toPrice;
}

export function isValidExchange(
  from: string,
  to: string,
  amount: string
): boolean {
  if (!from || !to || !amount) return false;
  const numAmount = parseFloat(amount);
  return !isNaN(numAmount) && numAmount > 0;
}

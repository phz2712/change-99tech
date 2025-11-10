export interface WalletBalance {
  currency: string;
  amount: number;
}

export interface CurrencyPrice {
  currency: string;
  price: number;
  date: string;
}

export interface ExchangeFormData {
  from: string;
  to: string;
  amount: string;
}

export interface ExchangeResult {
  receiveAmount: number;
  remainingBalance: number;
  error?: string;
}

export interface CurrencySelectCommonProps {
  currencies: string[];
  priceMap: Map<string, number>;
  isLoading: boolean;
}

export interface WalletCommonProps {
  wallet: WalletBalance[];
}

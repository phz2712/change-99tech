import { formatBalance } from "@/lib/format";

interface ExchangeResultProps {
  receiveAmount: number;
  receiveCurrency: string;
  remainingBalance: number;
  fromCurrency: string;
  error?: string;
}

export function ExchangeResult({
  receiveAmount,
  receiveCurrency,
  remainingBalance,
  fromCurrency,
  error,
}: ExchangeResultProps) {
  if (error) {
    return (
      <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
        <p className="text-sm font-medium text-destructive">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">You will receive:</span>
        <span className="text-lg font-bold text-primary">
          {formatBalance(receiveAmount)} {receiveCurrency}
        </span>
      </div>
      <div className="flex justify-between items-center pt-2 border-t border-border/50">
        <span className="text-xs text-muted-foreground">
          Remaining balance:
        </span>
        <span className="text-sm font-medium text-foreground">
          {formatBalance(remainingBalance)} {fromCurrency}
        </span>
      </div>
    </div>
  );
}

import { formatBalance, formatUSD } from "@/lib/format";
import { cn } from "@/lib/utils";

interface WalletInfoProps {
  wallet: Map<string, number>;
  selectedCurrency: string;
  priceMap: Map<string, number>;
  requestedAmount?: string;
}

export function WalletInfo({
  wallet,
  selectedCurrency,
  priceMap,
  requestedAmount = "0",
}: WalletInfoProps) {
  const balance = wallet.get(selectedCurrency);
  const price = priceMap.get(selectedCurrency);

  if (!selectedCurrency) return null;

  // User doesn't have this currency in wallet
  if (balance === undefined) {
    return (
      <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2 animate-in fade-in slide-in-from-top-2 duration-300">
        <span className="font-medium">
          ⚠️ You don't have {selectedCurrency} in your wallet
        </span>
      </div>
    );
  }

  const usdValue = price ? balance * price : 0;
  const requested = parseFloat(requestedAmount) || 0;
  const isInsufficient = requested > balance;

  return (
    <div className="space-y-2">
      <div className="text-sm text-muted-foreground space-y-1">
        <div className="flex justify-between">
          <span>Available:</span>
          <span
            className={`font-medium ${
              isInsufficient ? "text-destructive" : "text-foreground"
            }`}
          >
            {formatBalance(balance)} {selectedCurrency}
          </span>
        </div>
        {price && (
          <div className="flex justify-between">
            <span>Value:</span>
            <span className="font-medium text-foreground">
              {formatUSD(usdValue)}
            </span>
          </div>
        )}
      </div>
      <div
        className={cn(
          "text-xs text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2 animate-in fade-in slide-in-from-top-2 duration-300",
          isInsufficient && requested > 0 ? "block" : "hidden"
        )}
      >
        <span className="font-medium">
          ⚠️ Insufficient balance. You need {formatBalance(requested - balance)}{" "}
          more {selectedCurrency}
        </span>
      </div>
    </div>
  );
}

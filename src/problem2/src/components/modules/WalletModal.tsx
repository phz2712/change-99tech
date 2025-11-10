import { formatBalance, formatUSD } from "@/lib/format";
import { getTokenIcon } from "@/services/currency";

interface WalletModalProps {
  wallet: Map<string, number>;
  priceMap: Map<string, number>;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function WalletModal({ wallet, priceMap, isOpen }: WalletModalProps) {
  const totalUSD = Array.from(wallet.entries()).reduce(
    (sum, [currency, amount]) => {
      const price = priceMap.get(currency) || 0;
      return sum + amount * price;
    },
    0
  );

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-80 md:w-[calc(5/12*100vw)] bg-background border-l border-border shadow-lg transition-transform duration-300 z-50 overflow-y-auto ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="relative">
          <div className="p-4">
            <div className="px-4 pt-8 pb-4 md:py-6">
              <p className="text-sm text-muted-foreground mb-1">
                Assets Overview
              </p>
              <p className="text-2xl font-bold text-primary">
                {formatUSD(totalUSD)}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex w-full justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Currency
                </p>
                <p className="text-sm font-medium text-muted-foreground">
                  Amount
                </p>
              </div>
              {Array.from(wallet.entries()).map(([currency, amount]) => {
                const price = priceMap.get(currency) || 0;
                const usdValue = amount * price;

                return (
                  <div
                    key={currency}
                    className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex gap-x-4 items-center">
                      <div>
                        <img
                          src={getTokenIcon(currency)}
                          alt={currency}
                          className="w-10 h-10"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-foreground">
                          {currency}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {formatBalance(amount)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {price ? (
                        <>
                          <span className="font-medium text-foreground">
                            {formatUSD(usdValue)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatUSD(price)}
                          </span>
                        </>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          No price data
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

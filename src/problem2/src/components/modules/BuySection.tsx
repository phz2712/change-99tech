import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { formatUSD } from "@/lib/format";
import CurrencySelect from "./CurrencySelect";
import { memo } from "react";

interface BuySectionProps {
  receiveAmount: string;
  selectedCurrency: string;
  selectedFromCurrency: string;
  currencies: string[];
  isLoading: boolean;
  priceMap: Map<string, number>;
  onCurrencyChange: (value: string) => void;
  wallet: Map<string, number>;
}

function BuySectionComponent({
  receiveAmount,
  selectedCurrency,
  wallet,
  selectedFromCurrency,
  priceMap,
  currencies,
  isLoading,
  onCurrencyChange,
}: BuySectionProps) {
  const price = priceMap.get(selectedCurrency);
  const balance = wallet.get(selectedCurrency);
  const usdValue = price && balance !== undefined ? balance * price : 0;

  return (
    <Card className="border shadow-sm w-full min-w-[380px]">
      <CardContent className="py-3 space-y-2">
        <div className="flex gap-2 items-center justify-between">
          <div>
            <Label className="ml-1">To</Label>
            <CurrencySelect
              label=""
              value={selectedCurrency}
              onValueChange={onCurrencyChange}
              currencies={currencies.filter(
                (currency) => currency !== selectedFromCurrency
              )}
              disabled={isLoading}
              placeholder={isLoading ? "Loading..." : "Select currency"}
            />
          </div>
          <div>
            <Input
              type="text"
              value={receiveAmount}
              readOnly
              disabled
              className="border-0 p-0! bg-transparent! shadow-none text-right text-3xl md:text-3xl font-semibold px-2 w-[10ch] md:w-[16ch]"
            />
          </div>
        </div>
        <div className="min-h-5">
          {price && (
            <div className="flex justify-between text-muted-foreground text-sm">
              <span>Value:</span>
              <span className="font-medium text-foreground">
                {formatUSD(usdValue)}
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export const BuySection = memo(BuySectionComponent);

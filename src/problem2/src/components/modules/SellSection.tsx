import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { WalletInfo } from "./WalletInfo";
import CurrencySelect from "./CurrencySelect";
import { Button } from "@/components/ui/button";
import { memo } from "react";

interface SellSectionProps {
  amount: string;
  selectedCurrency: string;
  currencies: string[];
  wallet: Map<string, number>;
  priceMap: Map<string, number>;
  isLoading: boolean;
  onAmountChange: (value: string) => void;
  onCurrencyChange: (value: string) => void;
}

function SellSectionComponent({
  amount,
  selectedCurrency,
  currencies,
  wallet,
  priceMap,
  isLoading,
  onAmountChange,
  onCurrencyChange,
}: SellSectionProps) {
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/,/g, "");

    // Only allow numbers and one decimal point
    if (!/^\d*\.?\d*$/.test(value)) {
      return;
    }

    if (value.length <= 10) {
      onAmountChange(value);
    }
  };

  const formatDisplayValue = (value: string) => {
    if (!value) return "";
    const parts = value.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  };

  const handleMaxClick = () => {
    const walletBalance = wallet.get(selectedCurrency);
    if (walletBalance !== undefined) {
      onAmountChange(walletBalance.toString());
    }
  };

  return (
    <Card className="border shadow-sm w-full min-w-[380px]">
      <CardContent className="py-3 space-y-2">
        <Label>From</Label>
        <div className="flex gap-2 items-center justify-between">
          <div>
            <CurrencySelect
              label=""
              value={selectedCurrency}
              onValueChange={onCurrencyChange}
              currencies={currencies}
              disabled={isLoading}
              placeholder={isLoading ? "Loading..." : "Select currency"}
            />
          </div>
          <div>
            <div className="flex">
              <Input
                type="text"
                value={formatDisplayValue(amount)}
                onChange={handleAmountChange}
                placeholder="0.00"
                disabled={isLoading || !selectedCurrency}
                className="border-0 p-0 bg-transparent! outline-0 placeholder:text-placeholder shadow-none text-right text-3xl md:text-3xl font-semibold px-2 w-[10ch] md:w-[16ch] focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <div className="text-2xl">|</div>
              <Button
                variant="ghost"
                size="icon"
                className="ml-0.5"
                onClick={handleMaxClick}
                disabled={isLoading || !selectedCurrency}
              >
                Max
              </Button>
            </div>
          </div>
        </div>
        <div className="min-h-11">
          <WalletInfo
            wallet={wallet}
            selectedCurrency={selectedCurrency}
            priceMap={priceMap}
            requestedAmount={amount}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export const SellSection = memo(SellSectionComponent);

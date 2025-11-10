import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { MOCK_WALLET_MAP } from "./ExchangeForm.const";
import { useCurrencyData } from "../../hooks/useCurrencyData";
import { useExchange } from "../../hooks/useExchange";
import { useExchangeCalculation } from "../../hooks/useExchangeCalculation";
import { useExchangeForm } from "../../hooks/useExchangeForm";
import { useWalletSidebar } from "../../hooks/useWalletSidebar";
import { SellSection } from "../../components/modules/SellSection";
import { BuySection } from "../../components/modules/BuySection";
import { SwapButton } from "../../components/modules/SwapButton";
import { ExchangeResult } from "../../components/modules/ExchangeResult";
import { WalletModal } from "../../components/modules/WalletModal";
import { Toolbar } from "../../components/modules/Toolbar";
import { calculateExchangeRate } from "@/lib/exchange";

export default function ExchangeForm() {
  const { priceMap, isLoading, error } = useCurrencyData();
  const { result, exchange, reset, wallet } = useExchange(
    MOCK_WALLET_MAP,
    priceMap
  );
  const {
    isOpen: isWalletOpen,
    close: closeWallet,
    toggle: toggleWallet,
  } = useWalletSidebar();

  const {
    from,
    to,
    amount,
    allCurrencies,
    handleFromChange,
    handleToChange,
    handleAmountChange,
    handleSwap,
  } = useExchangeForm({ priceMap, isLoading, reset });

  const { receiveAmount } = useExchangeCalculation({
    from,
    to,
    amount,
    priceMap,
  });

  const exchangeRate = useMemo(
    () => calculateExchangeRate(from, to, priceMap),
    [from, to, priceMap]
  );

  const handleExchange = () => {
    exchange(from, to, amount);
  };

  if (error) {
    return (
      <Card className="w-full max-w-md mx-auto">
        <CardContent className="py-3">
          <p className="text-center text-destructive">
            Failed to fetch exchange rates.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {isWalletOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeWallet}
        />
      )}

      <Toolbar
        isWalletOpen={isWalletOpen}
        onToggleWallet={toggleWallet}
        onCloseWallet={closeWallet}
      />

      <div
        className={`transition-all duration-300 ease-in-out w-auto ${
          isWalletOpen ? "md:mr-[calc(5/12*100vw)]" : "mx-4"
        }`}
      >
        <Card className="w-full max-w-md contents">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold">Convert</CardTitle>
              <WalletModal
                wallet={wallet}
                priceMap={priceMap}
                isOpen={isWalletOpen}
                onOpenChange={closeWallet}
              />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <SellSection
              amount={amount}
              selectedCurrency={from}
              currencies={allCurrencies}
              wallet={wallet}
              priceMap={priceMap}
              isLoading={isLoading}
              onAmountChange={handleAmountChange}
              onCurrencyChange={handleFromChange}
            />
            <SwapButton disabled={!from && !to} onSwap={handleSwap} />

            <BuySection
              receiveAmount={receiveAmount}
              selectedCurrency={to}
              wallet={wallet}
              priceMap={priceMap}
              selectedFromCurrency={from}
              currencies={allCurrencies}
              isLoading={isLoading}
              onCurrencyChange={handleToChange}
            />
            <div className="min-h-5">
              {exchangeRate && (
                <div className="text-sm text-muted-foreground text-center">
                  Rate: 1 {from} ≈ {exchangeRate} {to}
                </div>
              )}
            </div>

            <Button
              variant="outline"
              className="w-full bg-[#A3E635]! disabled:text-[#9AA4B2] text-black! border-0 hover:brightness-105 disabled:bg-[#E2F7C0]! disabled:brightness-100! disabled:pointer-events-none"
              onClick={handleExchange}
              disabled={
                isLoading || !from || !to || !amount || parseFloat(amount) <= 0
              }
            >
              {isLoading ? "Loading..." : "Exchange"}
            </Button>

            {result && (
              <ExchangeResult
                receiveAmount={result.receiveAmount}
                receiveCurrency={to}
                remainingBalance={result.remainingBalance}
                fromCurrency={from}
                error={result.error}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}

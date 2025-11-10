import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ExchangeResult } from "../ExchangeResult";

describe("ExchangeResult", () => {
  it("should render success state with receive amount", () => {
    render(
      <ExchangeResult
        receiveAmount={1.5}
        receiveCurrency="ETH"
        remainingBalance={0.5}
        fromCurrency="BTC"
      />
    );

    expect(screen.getByText(/You will receive:/i)).toBeInTheDocument();
    expect(screen.getByText(/1.5 ETH/i)).toBeInTheDocument();
    expect(screen.getByText(/Remaining balance:/i)).toBeInTheDocument();
    expect(screen.getByText(/0.5 BTC/i)).toBeInTheDocument();
  });

  it("should render error state", () => {
    render(
      <ExchangeResult
        receiveAmount={0}
        receiveCurrency="ETH"
        remainingBalance={1}
        fromCurrency="BTC"
        error="Insufficient balance. Available: 1"
      />
    );

    expect(
      screen.getByText(/Insufficient balance. Available: 1/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/You will receive:/i)).not.toBeInTheDocument();
  });

  it("should format large numbers correctly", () => {
    render(
      <ExchangeResult
        receiveAmount={1234567.89}
        receiveCurrency="USDT"
        remainingBalance={9876543.21}
        fromCurrency="BTC"
      />
    );

    expect(screen.getByText(/1,234,567.89 USDT/i)).toBeInTheDocument();
    expect(screen.getByText(/9,876,543.21 BTC/i)).toBeInTheDocument();
  });

  it("should format small decimal numbers correctly", () => {
    render(
      <ExchangeResult
        receiveAmount={0.000123}
        receiveCurrency="BTC"
        remainingBalance={0.456789}
        fromCurrency="ETH"
      />
    );

    expect(screen.getByText(/0.000123 BTC/i)).toBeInTheDocument();
    expect(screen.getByText(/0.456789 ETH/i)).toBeInTheDocument();
  });

  it("should handle zero receive amount", () => {
    render(
      <ExchangeResult
        receiveAmount={0}
        receiveCurrency="ETH"
        remainingBalance={1}
        fromCurrency="BTC"
      />
    );

    expect(screen.getByText(/0 ETH/i)).toBeInTheDocument();
  });

  it("should render with different currency pairs", () => {
    render(
      <ExchangeResult
        receiveAmount={100}
        receiveCurrency="USDT"
        remainingBalance={50}
        fromCurrency="USDC"
      />
    );

    expect(screen.getByText(/100 USDT/i)).toBeInTheDocument();
    expect(screen.getByText(/50 USDC/i)).toBeInTheDocument();
  });

  it("should display custom error messages", () => {
    render(
      <ExchangeResult
        receiveAmount={0}
        receiveCurrency="ETH"
        remainingBalance={0}
        fromCurrency="BTC"
        error="Price data not available"
      />
    );

    expect(screen.getByText(/Price data not available/i)).toBeInTheDocument();
  });

  it("should not render success content when error is present", () => {
    render(
      <ExchangeResult
        receiveAmount={10}
        receiveCurrency="ETH"
        remainingBalance={5}
        fromCurrency="BTC"
        error="Some error"
      />
    );

    expect(screen.queryByText(/You will receive:/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/10 ETH/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Some error/i)).toBeInTheDocument();
  });
});

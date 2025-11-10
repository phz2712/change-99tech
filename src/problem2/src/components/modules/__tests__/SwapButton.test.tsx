import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SwapButton } from "../SwapButton";

describe("SwapButton", () => {
  it("should render button correctly", () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("should call onSwap when clicked", async () => {
    const mockOnSwap = vi.fn();
    const user = userEvent.setup();

    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockOnSwap).toHaveBeenCalledTimes(1);
  });

  it("should be disabled when disabled prop is true", () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton disabled={true} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
  });

  it("should not call onSwap when disabled and clicked", async () => {
    const mockOnSwap = vi.fn();
    const user = userEvent.setup();

    render(<SwapButton disabled={true} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    await user.click(button);

    expect(mockOnSwap).not.toHaveBeenCalled();
  });

  it("should be enabled when disabled prop is false", () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    expect(button).not.toBeDisabled();
  });

  it("should have correct styling classes", () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("rounded-full");
  });

  it("should handle multiple clicks", async () => {
    const mockOnSwap = vi.fn();
    const user = userEvent.setup();

    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    await user.click(button);
    await user.click(button);
    await user.click(button);

    expect(mockOnSwap).toHaveBeenCalledTimes(3);
  });

  it("should contain ArrowDownUp icon", () => {
    const mockOnSwap = vi.fn();
    render(<SwapButton disabled={false} onSwap={mockOnSwap} />);

    const button = screen.getByRole("button");
    const svg = button.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});

import { Button } from "@/components/ui/button";
import { ArrowDownUp } from "lucide-react";

interface SwapButtonProps {
  disabled: boolean;
  onSwap: () => void;
}

export function SwapButton({ disabled, onSwap }: SwapButtonProps) {
  return (
    <div className="relative w-full h-0">
      <div className="flex justify-center absolute transform left-1/2 -translate-x-1/2 -translate-y-[60%]">
        <Button
          variant="outline"
          size="icon"
          onClick={onSwap}
          disabled={disabled}
          className="rounded-full h-12 w-12 text-black! bg-[#A3E635]! border-0 hover:brightness-105 hover:scale-105 disabled:bg-[#D9F99D]!"
        >
          <ArrowDownUp className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

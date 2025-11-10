import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Wallet, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToolbarProps {
  isWalletOpen: boolean;
  onToggleWallet: () => void;
  onCloseWallet: () => void;
}

/**
 * Toolbar component for theme toggle and wallet controls
 * Fixed position top-right, responsive to wallet sidebar state
 */
export function Toolbar({
  isWalletOpen,
  onToggleWallet,
  onCloseWallet,
}: ToolbarProps) {
  return (
    <div
      className={cn(
        "fixed z-60 flex gap-x-4 top-4 right-4 transition-all duration-300 ease-in-out",
        isWalletOpen ? "md:right-[calc(5/12*100vw-1rem)]" : "right-4"
      )}
    >
      <ThemeToggle />

      <Button
        variant="outline"
        size="sm"
        className="gap-2 h-8"
        onClick={onToggleWallet}
      >
        <Wallet className="h-4 w-4" />
        My Asset
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={onCloseWallet}
        className={cn(
          "h-8 w-8 dark:bg-black! hover:brightness-80",
          isWalletOpen ? "flex" : "hidden"
        )}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { getTokenIcon } from "@/services/currency";
import { memo } from "react";

interface CurrencySelectProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  currencies: string[];
  disabled?: boolean;
  placeholder?: string;
}

function CurrencySelect({
  label,
  value,
  onValueChange,
  currencies,
  disabled,
  placeholder = "Select currency",
}: CurrencySelectProps) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onValueChange} disabled={disabled}>
        <SelectTrigger className="min-w-[120px] bg-transparent border-0 shadow-none">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {currencies.map((currency) => (
            <SelectItem key={currency} value={currency}>
              <div className="flex items-center gap-2">
                <img
                  src={getTokenIcon(currency)}
                  alt={currency}
                  className="w-5 h-5"
                />
                {currency}
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default memo(CurrencySelect);

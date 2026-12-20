import { Minus, Plus } from "lucide-react";

type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  label?: string;
};

export default function QuantityStepper({ value, onChange, min = 1, max = 10, label = "Quantity" }: QuantityStepperProps) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-ink/20">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus size={14} />
      </button>
      <span aria-live="polite" className="w-10 text-center text-[14px] tabular-nums">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className="flex h-11 w-11 items-center justify-center transition-colors hover:bg-ink/5 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Plus size={14} />
      </button>
    </div>
  );
}

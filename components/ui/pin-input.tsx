import { cn } from "@/lib/utils";

export function PinInput({
  value,
  onChange,
  disabled = false,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const digits = value.padStart(4, "").split("");

  return (
    <div className={cn("flex gap-3", className)}>
      {digits.map((digit, i) => (
        <input
          key={i}
          type="text"
          maxLength={1}
          value={digit}
          readOnly={disabled}
          autoComplete="off"
          inputMode="numeric"
          onChange={(e) => {
            const next = (e.target.value.replace(/\D/g, "")).slice(0, 4);
            onChange(next);
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace") {
              const next = digits.map((_, idx) => (idx === i ? "" : idx > i ? digits[idx - 1] : digits[idx])).join("");
              onChange(next);
            }
            if (e.key === "ArrowLeft" && i > 0) {
              (e.currentTarget.parentElement?.querySelector(`input:nth-child(${i})`) as HTMLInputElement)?.focus();
            }
            if (e.key === "ArrowRight" && i < 3) {
              (e.currentTarget.parentElement?.querySelector(`input:nth-child(${i + 2})`) as HTMLInputElement)?.focus();
            }
          }}
          className={cn(
            "pin-cell",
            disabled ? "bg-[#F4F1EA] text-fg/30 cursor-not-allowed" : "bg-white cursor-text",
            className
          )}
        />
      ))}
    </div>
  );
}

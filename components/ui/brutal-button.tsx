import { cn } from "@/lib/utils";

type BrutalButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "ochre" | "white";
  size?: "md" | "lg";
  pressed?: boolean;
};

export function BrutalButton({
  className,
  variant = "ochre",
  size = "lg",
  pressed = false,
  ...props
}: BrutalButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-black uppercase tracking-wider border-brutal rounded-none transition-all duration-150 outline-none active:brutal-pressed disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    ochre:
      "bg-cleva-ochre text-cleva-black shadow-brutal hover:bg-cleva-ochre/90 active:bg-[#C0782E]",
    white:
      "bg-white text-cleva-black shadow-brutal hover:bg-[#F4F1EA] active:bg-[#E8E3D9]",
  };

  const sizes = {
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-xl",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], pressed ? "brutal-pressed" : "", className)}
      {...props}
    />
  );
}

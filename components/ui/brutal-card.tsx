import { cn } from "@/lib/utils";

export function BrutalCard({
  className,
  shadow = "lg",
  ...props
}: {
  className?: string;
  shadow?: "sm" | "lg";
  children?: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-white border-brutal rounded-none",
        shadow === "sm" ? "shadow-brutal-sm" : "shadow-brutal-lg",
        className
      )}
      {...props}
    />
  );
}

export function BrutalCardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("bg-cleva-navy text-white p-3 border-b-brutal -mx-3 -mt-3 mb-4", className)} {...props} />
  );
}

export function BrutalCardBody({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("p-4", className)} {...props} />;
}

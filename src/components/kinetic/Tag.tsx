import { cn } from "@/lib/utils";

export const Tag = ({ children, className, dotColor = "muted" }: { children: React.ReactNode; className?: string; dotColor?: "muted" | "accent" | "blue" }) => (
  <span
    className={cn(
      "inline-flex items-center gap-2 bg-card border border-border rounded-full px-4 py-1.5 text-sm font-medium",
      className
    )}
  >
    <span
      className={cn(
        "inline-block w-1.5 h-1.5 rounded-full",
        dotColor === "muted" && "bg-muted-foreground/50",
        dotColor === "accent" && "bg-accent",
        dotColor === "blue" && "bg-brand-blue"
      )}
    />
    {children}
  </span>
);

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "bg-panel border-border text-muted-foreground",
        outline: "bg-transparent border-border-strong text-foreground",
        accent: "bg-accent/15 border-accent/30 text-accent",
        positive: "bg-positive/15 border-positive/30 text-positive",
        warning: "bg-warning/15 border-warning/30 text-warning",
        danger: "bg-danger/15 border-danger/30 text-danger",
        solid: "bg-foreground text-background border-transparent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  );
}

export { Badge, badgeVariants };

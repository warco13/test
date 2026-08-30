import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-8 w-full rounded-sm border border-border bg-panel px-2.5 text-xs text-foreground outline-none placeholder:text-muted-foreground focus:border-border-strong disabled:opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export { Input };

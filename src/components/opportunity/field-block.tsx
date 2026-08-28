import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function FieldBlock({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <dt className="font-mono text-[10px] font-semibold uppercase tracking-wide text-accent/80">
        {label}
      </dt>
      <dd className="text-[13px] leading-relaxed text-foreground/90">{children}</dd>
    </div>
  );
}

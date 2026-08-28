import { cn } from "@/lib/utils";
import { scoreTone } from "@/lib/scoring";

const toneClasses: Record<ReturnType<typeof scoreTone>, string> = {
  positive: "text-positive",
  warning: "text-warning",
  danger: "text-danger",
};

const toneBg: Record<ReturnType<typeof scoreTone>, string> = {
  positive: "bg-positive",
  warning: "bg-warning",
  danger: "bg-danger",
};

export function ScoreMeter({
  label,
  value,
  size = "md",
}: {
  label: string;
  value: number;
  size?: "sm" | "md" | "lg";
}) {
  const tone = scoreTone(value);
  return (
    <div className="flex flex-col gap-1">
      <div className={cn("flex gap-2", size === "lg" ? "flex-col" : "items-baseline justify-between")}>
        <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span
          className={cn(
            "font-mono-tab font-semibold",
            toneClasses[tone],
            size === "lg" ? "text-2xl" : size === "sm" ? "text-xs" : "text-sm",
          )}
        >
          {value}
          <span className="text-muted-foreground">/100</span>
        </span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full", toneBg[tone])}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}

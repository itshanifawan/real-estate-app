import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, string> = {
  active: "bg-signal-greenBg text-signal-green",
  pending: "bg-signal-amberBg text-signal-amber",
  sold: "bg-gold/15 text-gold-dark",
  draft: "bg-ink-900/[0.06] text-ink-400",
  new: "bg-gold/15 text-gold-dark",
  contacted: "bg-signal-amberBg text-signal-amber",
  "tour scheduled": "bg-signal-amberBg text-signal-amber",
  "offer made": "bg-signal-greenBg text-signal-green",
  closed: "bg-ink-900/[0.06] text-ink-400",
  completed: "bg-signal-greenBg text-signal-green",
  "in escrow": "bg-signal-amberBg text-signal-amber",
  "pending approval": "bg-signal-redBg text-signal-red",
};

export function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-medium capitalize sm:px-2.5 sm:py-1 sm:text-[11.5px]",
        STATUS_STYLES[key] ?? "bg-ink-900/[0.06] text-ink-700"
      )}
    >
      <span className="key-mark scale-[0.6]" />
      {status}
    </span>
  );
}

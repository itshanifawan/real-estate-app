import {
  LucideIcon,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  icon: LucideIcon;
}

export function StatCard({
  label,
  value,
  delta,
  trend,
  icon: Icon,
}: StatCardProps) {
  const isUp = trend === "up";

  return (
    <div className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#101322] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A227]/30 hover:shadow-[0_25px_70px_rgba(0,0,0,0.35)]">
      
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#C9A227]/[0.06] blur-3xl transition-opacity duration-300 group-hover:bg-[#C9A227]/[0.10]" />

      <div className="relative flex items-start justify-between">
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/40">
          {label}
        </p>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A227]/20 bg-[#C9A227]/10 text-[#D9B43A] transition-all duration-300 group-hover:scale-105 group-hover:border-[#C9A227]/35 group-hover:bg-[#C9A227]/15">
          <Icon size={17} strokeWidth={1.8} />
        </div>
      </div>

      <p className="relative mt-5 font-display text-[30px] font-semibold leading-none tracking-tight text-white">
        {value}
      </p>

      <div className="relative mt-4 flex flex-wrap items-center gap-2">
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold ${
            isUp
              ? "border border-emerald-400/15 bg-emerald-400/10 text-emerald-300"
              : "border border-red-400/15 bg-red-400/10 text-red-300"
          }`}
        >
          {isUp ? (
            <ArrowUpRight size={12} />
          ) : (
            <ArrowDownRight size={12} />
          )}

          {delta}
        </span>

        <span className="text-[10px] text-white/25">
          vs last month
        </span>
      </div>
    </div>
  );
}
"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface RevenuePoint {
  month: string;
  revenue: number;
  deals: number;
}

interface RevenueChartProps {
  data: RevenuePoint[];
  growthLabel?: string;
}

export function RevenueChart({
  data,
  growthLabel,
}: RevenueChartProps) {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#101322] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.2)] sm:p-6">
      
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C9A227]/[0.045] blur-[90px]" />

      <div className="relative mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#D9B43A]" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D9B43A]">
              Performance
            </p>
          </div>

          <p className="font-display text-[18px] font-semibold text-white">
            Revenue trend
          </p>

          <p className="mt-1 text-[11px] text-white/35">
            Closed-deal commission over the last 7 months
          </p>
        </div>

        {growthLabel && (
          <span className="flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {growthLabel}
          </span>
        )}
      </div>

      <div className="relative h-[240px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 5,
              left: -15,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="revenueGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#D9B43A"
                  stopOpacity={0.3}
                />

                <stop
                  offset="100%"
                  stopColor="#D9B43A"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "rgba(255,255,255,0.35)",
                fontSize: 11,
              }}
              dy={8}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "rgba(255,255,255,0.25)",
                fontSize: 10,
              }}
              width={40}
            />

            <Tooltip
              cursor={{
                stroke: "rgba(217,180,58,0.25)",
                strokeWidth: 1,
              }}
              contentStyle={{
                background: "#111525",
                border: "1px solid rgba(217,180,58,0.22)",
                borderRadius: "14px",
                fontSize: 11,
                color: "#ffffff",
                boxShadow:
                  "0 20px 50px rgba(0,0,0,0.4)",
              }}
              labelStyle={{
                color: "rgba(255,255,255,0.5)",
                marginBottom: 4,
              }}
              formatter={(value) => {
                const numericValue = Number(value ?? 0);

                return [
                  `PKR ${numericValue.toLocaleString()} Cr`,
                  "Revenue",
                ];
              }}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#D9B43A"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              activeDot={{
                r: 5,
                fill: "#D9B43A",
                stroke: "#070914",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
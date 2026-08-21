"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

import {
  BarChart3,
  TrendingUp,
} from "lucide-react";

interface TypeCount {
  type: string;
  count: number;
}

interface ListingsTypeChartProps {
  data: TypeCount[];
}

/*
|--------------------------------------------------------------------------
| Premium Navy + Gold palette
|--------------------------------------------------------------------------
*/

const BAR_COLORS = [
  "#D9B43A",
  "#E7C65B",
  "#C9A227",
  "#6F89B5",
  "#4F6F9F",
];

/*
|--------------------------------------------------------------------------
| Component
|--------------------------------------------------------------------------
*/

export function ListingsTypeChart({
  data,
}: ListingsTypeChartProps) {
  const total = data.reduce(
    (sum, item) => sum + item.count,
    0
  );

  const highest =
    data.length > 0
      ? data.reduce((previous, current) =>
          current.count > previous.count
            ? current
            : previous
        )
      : null;

  return (
    <div className="group relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#101322] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-0.5 hover:border-[#C9A227]/25 hover:shadow-[0_25px_75px_rgba(0,0,0,0.32)] sm:p-6">

      {/* =====================================================
          AMBIENT BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">

        {/* Gold glow */}

        <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[#C9A227]/[0.055] blur-[80px] transition-all duration-700 group-hover:bg-[#C9A227]/[0.09]" />

        {/* Navy / blue glow */}

        <div className="absolute -bottom-24 -left-24 h-52 w-52 rounded-full bg-[#4F6F9F]/[0.06] blur-[80px]" />

        {/* Subtle grid */}

        <div
          className="absolute inset-0 opacity-[0.012]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="relative flex items-start justify-between gap-4">

        <div className="flex min-w-0 items-center gap-3">

          {/* Icon */}

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C9A227]/20 bg-[#C9A227]/10 text-[#D9B43A] shadow-[0_8px_25px_rgba(201,162,39,0.08)] transition-all duration-300 group-hover:border-[#C9A227]/35 group-hover:bg-[#C9A227]/15">
            <BarChart3
              size={18}
              strokeWidth={1.8}
            />
          </div>

          {/* Title */}

          <div className="min-w-0">

            <div className="flex items-center gap-2">
              <p className="truncate font-display text-[15px] font-semibold text-white">
                Inventory by Type
              </p>

              <span className="hidden rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 text-[8px] uppercase tracking-[0.12em] text-white/25 sm:inline-flex">
                Live
              </span>
            </div>

            <p className="mt-0.5 text-[10.5px] text-white/35">
              Active property distribution
            </p>

          </div>
        </div>

        {/* =================================================
            TOTAL INVENTORY
        ================================================= */}

        <div className="shrink-0 rounded-xl border border-white/[0.07] bg-white/[0.035] px-3 py-2 text-right backdrop-blur-xl">

          <p className="text-[8px] font-medium uppercase tracking-[0.16em] text-white/30">
            Total
          </p>

          <p className="mt-0.5 font-display text-[18px] font-semibold leading-none text-white">
            {total.toLocaleString()}
          </p>

        </div>
      </div>

      {/* =====================================================
          INSIGHT
      ===================================================== */}

      {highest && (
        <div className="relative mt-5 flex items-center gap-2.5 rounded-xl border border-white/[0.05] bg-white/[0.02] px-3 py-2.5">

          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-400/10 bg-emerald-400/10 text-emerald-300">
            <TrendingUp size={13} />
          </div>

          <p className="min-w-0 truncate text-[10.5px] text-white/40">
            <span className="font-medium text-white/70">
              {highest.type}
            </span>{" "}
            leads with{" "}
            <span className="font-semibold text-[#E7C65B]">
              {highest.count}
            </span>{" "}
            listings
          </p>
        </div>
      )}

      {/* =====================================================
          CHART
      ===================================================== */}

      <div className="relative mt-5 h-[245px]">

        {data.length === 0 ? (
          /* =================================================
             EMPTY STATE
          ================================================= */

          <div className="flex h-full items-center justify-center">

            <div className="text-center">

              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.025] text-white/20">
                <BarChart3 size={22} />
              </div>

              <p className="mt-3 text-[11px] text-white/30">
                No inventory data available
              </p>

              <p className="mt-1 text-[9px] text-white/15">
                Property distribution will appear here
              </p>

            </div>
          </div>
        ) : (

          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <BarChart
              data={data}
              margin={{
                top: 12,
                right: 5,
                left: -20,
                bottom: 5,
              }}
              barCategoryGap="22%"
            >

              {/* Grid */}

              <CartesianGrid
                vertical={false}
                stroke="rgba(255,255,255,0.055)"
                strokeDasharray="3 5"
              />

              {/* X Axis */}

              <XAxis
                dataKey="type"
                tickLine={false}
                axisLine={false}
                tick={{
                  fill: "rgba(255,255,255,0.38)",
                  fontSize: 10,
                }}
                dy={8}
              />

              {/* Y Axis */}

              <YAxis
                allowDecimals={false}
                tickLine={false}
                axisLine={false}
                tick={{
                  fill: "rgba(255,255,255,0.25)",
                  fontSize: 10,
                }}
              />

              {/* Tooltip */}

              <Tooltip
                cursor={{
                  fill: "rgba(217,180,58,0.045)",
                }}
                contentStyle={{
                  background:
                    "rgba(16,19,34,0.97)",
                  border:
                    "1px solid rgba(217,180,58,0.2)",
                  borderRadius: "14px",
                  boxShadow:
                    "0 20px 50px rgba(0,0,0,0.45)",
                  color: "#ffffff",
                  fontSize: 11,
                  padding: "10px 13px",
                  backdropFilter:
                    "blur(18px)",
                }}
                labelStyle={{
                  color:
                    "rgba(255,255,255,0.45)",
                  marginBottom: 5,
                  fontSize: 10,
                  fontWeight: 500,
                }}
                itemStyle={{
                  color: "#E7C65B",
                  fontWeight: 600,
                }}
                formatter={(value) => [
                  Number(value ?? 0).toLocaleString(),
                  "Listings",
                ]}
              />

              {/* Bars */}

              <Bar
                dataKey="count"
                radius={[8, 8, 3, 3]}
                maxBarSize={42}
                animationDuration={1000}
                animationEasing="ease-out"
              >

                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.type}`}
                    fill={
                      BAR_COLORS[
                        index % BAR_COLORS.length
                      ]
                    }
                    fillOpacity={
                      highest?.type === entry.type
                        ? 1
                        : 0.72
                    }
                  />
                ))}

              </Bar>

            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* =====================================================
          LEGEND
      ===================================================== */}

      {data.length > 0 && (
        <div className="relative mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/[0.06] pt-4">

          {data.slice(0, 5).map(
            (item, index) => {
              const isHighest =
                highest?.type === item.type;

              return (
                <div
                  key={item.type}
                  className="flex items-center gap-1.5"
                >

                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        BAR_COLORS[
                          index %
                            BAR_COLORS.length
                        ],
                      boxShadow: isHighest
                        ? `0 0 8px ${
                            BAR_COLORS[
                              index %
                                BAR_COLORS.length
                            ]
                          }`
                        : "none",
                    }}
                  />

                  <span
                    className={`text-[9.5px] ${
                      isHighest
                        ? "font-medium text-white/60"
                        : "text-white/30"
                    }`}
                  >
                    {item.type}
                  </span>

                </div>
              );
            }
          )}

        </div>
      )}

      {/* =====================================================
          BOTTOM ACCENT
      ===================================================== */}

      <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-1/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C9A227]/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

    </div>
  );
}
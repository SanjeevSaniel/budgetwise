"use client";

import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatCurrency } from "@/lib/utils";

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const INR = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

interface SpendingBarProps {
  data: { category: string; amount: number }[];
  height?: number | string;
}

export function SpendingBar({ data, height = 180 }: SpendingBarProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center text-xs text-muted-foreground" style={{ height: height === "100%" ? 160 : height }}>
        No expenses yet
      </div>
    );
  }

  const chartConfig: ChartConfig = Object.fromEntries(
    data.map((d, i) => [d.category, { label: d.category, color: COLORS[i % COLORS.length] }])
  );

  const max = data[0]?.amount ?? 1;

  return (
    <div className="flex gap-4">
      {/* Bar chart */}
      <ChartContainer config={chartConfig} style={{ height, minWidth: 0, minHeight: height === "100%" ? 160 : undefined }} className="flex-1">
        <BarChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="category"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
            tickMargin={6}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            width={36}
          />
          <ChartTooltip
            cursor={{ fill: "var(--muted)", opacity: 0.5 }}
            content={<ChartTooltipContent formatter={(v) => INR(Number(v))} />}
          />
          <Bar dataKey="amount" radius={[3, 3, 0, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>

      {/* Stat legend — same pattern as SavingsRadial */}
      <div className="shrink-0 flex flex-col justify-center gap-2 min-w-[120px]">
        {data.map((d, i) => {
          const pct = max > 0 ? (d.amount / max) * 100 : 0;
          return (
            <div key={d.category} className="space-y-0.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground truncate">
                  <span className="h-2 w-2 rounded-sm shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                  {d.category}
                </span>
                <span className="text-[11px] font-semibold tabular-nums shrink-0">{formatCurrency(d.amount)}</span>
              </div>
              <div className="h-1 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: COLORS[i % COLORS.length] }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

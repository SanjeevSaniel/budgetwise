"use client";

import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatCurrency } from "@/lib/utils";

const BAR_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

const INR = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

interface CategoryChartProps {
  data: { name: string; income: number; expense: number; total: number }[];
  height?: number | string;
}

export function CategoryChart({ data, height = 220 }: CategoryChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center text-xs text-muted-foreground" style={{ height: height === "100%" ? 160 : height }}>
        No category data
      </div>
    );
  }

  const chartConfig: ChartConfig = Object.fromEntries(
    data.map((d, i) => [d.name, { label: d.name, color: BAR_COLORS[i % BAR_COLORS.length] }])
  );

  const max = data[0]?.total ?? 1;

  return (
    <div className="flex gap-4">
      {/* Horizontal bar chart */}
      <ChartContainer config={chartConfig} style={{ height, minWidth: 0, minHeight: height === "100%" ? 160 : undefined }} className="flex-1">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 4, left: 0, bottom: 0 }} barSize={14}>
          <XAxis
            type="number"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 10, fill: "var(--muted-foreground)" }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            width={80}
          />
          <ChartTooltip
            cursor={{ fill: "var(--muted)", opacity: 0.5 }}
            content={<ChartTooltipContent formatter={(v) => INR(Number(v))} />}
          />
          <Bar dataKey="total" radius={[0, 4, 4, 0]}>
            {data.map((_, i) => (
              <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>

      {/* Legend panel — same pattern as SavingsRadial */}
      <div className="shrink-0 flex flex-col justify-center gap-2 min-w-[130px]">
        {data.slice(0, 6).map((d, i) => {
          const pct = max > 0 ? (d.total / max) * 100 : 0;
          return (
            <div key={d.name} className="space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-sm shrink-0" style={{ background: BAR_COLORS[i % BAR_COLORS.length] }} />
                  {d.name}
                </span>
                <span className="text-xs font-semibold tabular-nums">{formatCurrency(d.total)}</span>
              </div>
              {/* Mini progress bar */}
              <div className="h-1 rounded-full bg-muted overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: BAR_COLORS[i % BAR_COLORS.length] }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

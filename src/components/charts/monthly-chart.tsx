"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  income:  { label: "Income",  color: "var(--chart-1)" },
  expense: { label: "Expense", color: "var(--chart-4)" },
} satisfies ChartConfig;

const INR = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

interface MonthlyChartProps {
  data: { month: string; income: number; expense: number }[];
  height?: number | string;
}

export function MonthlyChart({ data, height = 220 }: MonthlyChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center text-xs text-muted-foreground" style={{ height: height === "100%" ? 160 : height }}>
        No data for this period
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} style={{ height, minHeight: height === "100%" ? 160 : undefined }} className="w-full">
      <AreaChart data={data} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="fillIncome" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="var(--color-income)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-income)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="fillExpense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%"  stopColor="var(--color-expense)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="var(--color-expense)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickMargin={8}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          width={44}
        />
        <ChartTooltip
          cursor={{ stroke: "var(--border)", strokeWidth: 1, strokeDasharray: "4 2" }}
          content={<ChartTooltipContent formatter={(v) => INR(Number(v))} indicator="dot" />}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Area dataKey="income"  type="monotone" stroke="var(--color-income)"  strokeWidth={2} fill="url(#fillIncome)"  dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
        <Area dataKey="expense" type="monotone" stroke="var(--color-expense)" strokeWidth={2} fill="url(#fillExpense)" dot={false} activeDot={{ r: 4, strokeWidth: 0 }} />
      </AreaChart>
    </ChartContainer>
  );
}

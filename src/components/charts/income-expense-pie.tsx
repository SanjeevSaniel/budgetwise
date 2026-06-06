"use client";

import { Pie, PieChart, Label } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { formatCurrency } from "@/lib/utils";

const INR = (v: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(v);

interface IncomeExpensePieProps {
  data: { name: string; value: number; fill: string }[];
  totalIncome: number;
  totalExpenses: number;
}

const chartConfig: ChartConfig = {
  value:    { label: "Amount" },
  Income:   { label: "Income",   color: "var(--chart-1)" },
  Expenses: { label: "Expenses", color: "var(--chart-4)" },
};

export function IncomeExpensePie({ data, totalIncome, totalExpenses }: IncomeExpensePieProps) {
  const balance = totalIncome - totalExpenses;
  const hasData = totalIncome > 0 || totalExpenses > 0;

  const pct = totalIncome > 0 ? Math.round((totalExpenses / totalIncome) * 100) : 0;

  const rows = [
    { label: "Income",   value: totalIncome,   color: "var(--chart-1)", textCls: "text-emerald-600 dark:text-emerald-400" },
    { label: "Expenses", value: totalExpenses,  color: "var(--chart-4)", textCls: "text-red-500 dark:text-red-400" },
  ];

  return (
    <div className="flex items-start gap-6">
      {/* Donut */}
      <ChartContainer config={chartConfig} className="h-[110px] w-[110px] shrink-0">
        <PieChart>
          <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(v) => INR(Number(v))} hideLabel />} />
          {hasData ? (
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={34} outerRadius={50} paddingAngle={3} strokeWidth={0}>
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox)) return null;
                  return (
                    <text textAnchor="middle" dominantBaseline="middle">
                      <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) - 6} style={{ fill: balance >= 0 ? "var(--chart-1)" : "var(--chart-4)", fontSize: 13, fontWeight: 700 }}>
                        {pct}%
                      </tspan>
                      <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 10} style={{ fill: "var(--muted-foreground)", fontSize: 9 }}>
                        spent
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          ) : (
            <Pie data={[{ name: "empty", value: 1, fill: "var(--muted)" }]} dataKey="value" cx="50%" cy="50%" innerRadius={34} outerRadius={50} strokeWidth={0} />
          )}
        </PieChart>
      </ChartContainer>

      {/* Stat + legend */}
      <div className="flex flex-col gap-3 pt-1">
        <div>
          <p className={`text-xl font-bold tabular-nums ${balance >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
            {formatCurrency(balance)}
          </p>
          <p className={`text-sm font-medium ${balance >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
            {balance >= 0 ? "Surplus" : "Deficit"}
          </p>
          <p className="text-xs text-muted-foreground">net balance</p>
        </div>
        <div className="space-y-2">
          {rows.map((r) => (
            <div key={r.label} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: r.color }} />
              <span className="w-14">{r.label}</span>
              <span className={`font-semibold tabular-nums ${r.textCls}`}>{formatCurrency(r.value)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

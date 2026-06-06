"use client";

import { RadialBar, RadialBarChart, PolarAngleAxis, Label } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  rate: { label: "Savings Rate", color: "var(--chart-1)" },
} satisfies ChartConfig;

interface SavingsRadialProps {
  rate: number; // 0–100
}

export function SavingsRadial({ rate }: SavingsRadialProps) {
  const color  = rate >= 30 ? "var(--chart-1)" : rate >= 15 ? "var(--chart-3)" : "var(--chart-4)";
  const status = rate >= 30 ? "Excellent" : rate >= 15 ? "Good" : rate > 0 ? "Low" : "None";

  const tiers = [
    { range: "≥ 30%", label: "Excellent", color: "var(--chart-1)" },
    { range: "15–29%", label: "Good",     color: "var(--chart-3)" },
    { range: "< 15%",  label: "Low",      color: "var(--chart-4)" },
  ];

  return (
    <div className="flex items-start gap-6">
      {/* Radial gauge */}
      <ChartContainer config={chartConfig} className="h-[110px] w-[110px] shrink-0">
        <RadialBarChart data={[{ name: "rate", value: Math.max(0, Math.min(100, rate)) }]} startAngle={90} endAngle={-270} innerRadius={34} outerRadius={50}>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" background={{ fill: "var(--muted)" }} fill={color} cornerRadius={8} />
          <Label content={({ viewBox }) => {
            if (!viewBox || !("cx" in viewBox)) return null;
            return (
              <text textAnchor="middle" dominantBaseline="middle">
                <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) - 6} style={{ fill: color, fontSize: 18, fontWeight: 700 }}>
                  {rate.toFixed(0)}%
                </tspan>
                <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 11} style={{ fill: "var(--muted-foreground)", fontSize: 10 }}>
                  {status}
                </tspan>
              </text>
            );
          }} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent formatter={(v) => `${Number(v).toFixed(1)}%`} hideLabel />} />
        </RadialBarChart>
      </ChartContainer>

      {/* Stat + legend */}
      <div className="flex flex-col gap-3 pt-1">
        <div>
          <p className="text-xl font-bold" style={{ color }}>{rate.toFixed(1)}%</p>
          <p className="text-sm font-medium" style={{ color }}>{status}</p>
          <p className="text-xs text-muted-foreground">savings rate</p>
        </div>
        <div className="space-y-1">
          {tiers.map((t) => (
            <div key={t.label} className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: t.color }} />
              <span style={{ color: t.color }} className="font-medium w-12">{t.range}</span>
              <span>— {t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

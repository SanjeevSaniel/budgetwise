// SSR — searchParams requires dynamic
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { monthFilter, monthLabel } from "@/lib/month-filter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { MonthlyChart } from "@/components/charts/monthly-chart";
import { IncomeExpensePie } from "@/components/charts/income-expense-pie";
import { CategoryChart } from "@/components/charts/category-chart";
import { SavingsRadial } from "@/components/charts/savings-radial";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Reports" };

async function getReportData(month: string | null) {
  const where = monthFilter(month);
  const transactions = await db.transaction.findMany({ where, orderBy: { date: "asc" } });

  const categoryMap: Record<string, { income: number; expense: number; count: number }> = {};
  const monthMap:    Record<string, { income: number; expense: number; month: string }> = {};

  for (const tx of transactions) {
    if (!categoryMap[tx.category]) categoryMap[tx.category] = { income: 0, expense: 0, count: 0 };
    if (tx.type === "income") categoryMap[tx.category].income += tx.amount;
    else categoryMap[tx.category].expense += tx.amount;
    categoryMap[tx.category].count += 1;

    const key = new Date(tx.date).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
    if (!monthMap[key]) monthMap[key] = { income: 0, expense: 0, month: key };
    if (tx.type === "income") monthMap[key].income += tx.amount;
    else monthMap[key].expense += tx.amount;
  }

  const totalIncome   = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const savingsRate   = totalIncome > 0 ? Math.max(0, Math.min(100, ((totalIncome - totalExpenses) / totalIncome) * 100)) : 0;

  return {
    categoryData: Object.entries(categoryMap)
      .map(([name, v]) => ({ name, income: v.income, expense: v.expense, count: v.count, total: v.income + v.expense }))
      .sort((a, b) => b.total - a.total),
    monthlyData: Object.values(monthMap),
    totalIncome,
    totalExpenses,
    count: transactions.length,
    savingsRate,
  };
}

interface Props {
  searchParams: Promise<{ month?: string }>;
}

export default async function ReportsPage({ searchParams }: Props) {
  const { month } = await searchParams;
  const { categoryData, monthlyData, totalIncome, totalExpenses, count, savingsRate } =
    await getReportData(month ?? null);

  const pieData = [
    { name: "Income",   value: totalIncome,   fill: "var(--chart-1)" },
    { name: "Expenses", value: totalExpenses,  fill: "var(--chart-4)" },
  ];

  const kpis = [
    { label: "Transactions", value: count.toString(),                icon: BarChart3,    color: "text-primary",                                                                  bg: "bg-primary/10" },
    { label: "Income",        value: formatCurrency(totalIncome),    icon: TrendingUp,   color: "text-emerald-600 dark:text-emerald-400",                                        bg: "bg-emerald-100 dark:bg-emerald-900/30" },
    { label: "Expenses",      value: formatCurrency(totalExpenses),  icon: TrendingDown, color: "text-red-500 dark:text-red-400",                                                bg: "bg-red-100 dark:bg-red-900/30" },
    { label: "Savings Rate",  value: `${savingsRate.toFixed(1)}%`,   icon: PiggyBank,    color: savingsRate >= 20 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500", bg: savingsRate >= 20 ? "bg-emerald-100 dark:bg-emerald-900/30" : "bg-amber-100 dark:bg-amber-900/30" },
  ];

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scrollbar-thin -mx-6 px-6 -my-6 py-6">
    <div className="space-y-4 pb-6">

      {/* Filter badge */}
      {month && (
        <Badge variant="outline" className="text-xs gap-1.5 w-fit">
          Showing: <span className="font-semibold text-foreground">{monthLabel(month)}</span>
        </Badge>
      )}

      {/* ── KPI strip — 4 compact inline cards ── */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="px-4 py-3 flex items-center gap-3">
              <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded ${k.bg}`}>
                <k.icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground truncate">{k.label}</p>
                <p className={`text-base font-bold tabular-nums leading-tight ${k.color}`}>{k.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* ── Row 2: monthly trend (full width) ── */}
      <Card>
        <CardHeader className="px-5 pt-4 pb-1">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-sm font-semibold">Monthly Trend</CardTitle>
              <CardDescription className="text-xs">Income vs expenses across months</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-2 pb-4 pt-1">
          <MonthlyChart data={monthlyData} height={220} />
        </CardContent>
      </Card>

      {/* ── Row 3: donut + savings — equal height, content centered ── */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader className="px-5 pt-4 pb-1 shrink-0">
            <CardTitle className="text-sm font-semibold">Income vs Expenses</CardTitle>
            <CardDescription className="text-xs">Overall financial split</CardDescription>
          </CardHeader>
          <CardContent className="px-5 pb-5 pt-2 flex-1 flex items-center">
            <IncomeExpensePie data={pieData} totalIncome={totalIncome} totalExpenses={totalExpenses} />
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="px-5 pt-4 pb-1 shrink-0">
            <CardTitle className="text-sm font-semibold">Savings Health</CardTitle>
            <CardDescription className="text-xs">How much of income is saved</CardDescription>
          </CardHeader>
          <CardContent className="px-5 pb-5 pt-2 flex-1 flex items-center">
            <SavingsRadial rate={savingsRate} />
          </CardContent>
        </Card>
      </div>

      {/* ── Row 4: category breakdown (full width) ── */}
      <Card>
        <CardHeader className="px-5 pt-4 pb-1">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-sm font-semibold">Spending by Category</CardTitle>
              <CardDescription className="text-xs">Total amount per category</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-5 pt-2">
          <CategoryChart
            data={categoryData}
            height={Math.min(Math.max(160, categoryData.length * 38), 360)}
          />
        </CardContent>
      </Card>

    </div>
    </div>
  );
}

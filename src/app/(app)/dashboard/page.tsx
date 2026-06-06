// SSR — fetched fresh on every request
import { db } from '@/lib/db';
import { formatCurrency, formatDate } from '@/lib/utils';
import { monthFilter, monthLabel } from '@/lib/month-filter';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MonthlyChart } from '@/components/charts/monthly-chart';
import { SpendingBar } from '@/components/charts/spending-bar';
import { IncomeExpensePie } from '@/components/charts/income-expense-pie';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Dashboard' };

async function getDashboardData(month: string | null) {
  const where = monthFilter(month);

  const [recent, allTx] = await Promise.all([
    db.transaction.findMany({ where, orderBy: { date: 'desc' }, take: 5 }),
    db.transaction.findMany({
      where,
      select: { amount: true, type: true, date: true, category: true },
      orderBy: { date: 'asc' },
    }),
  ]);

  type TxRow = { amount: number; type: string; date: Date; category: string };
  const rows = allTx as TxRow[];

  const totalIncome = rows
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);
  const totalExpenses = rows
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const monthMap: Record<
    string,
    { month: string; income: number; expense: number }
  > = {};
  const catMap: Record<string, number> = {};

  for (const tx of rows) {
    const key = new Date(tx.date).toLocaleDateString('en-IN', {
      month: 'short',
      year: '2-digit',
    });
    if (!monthMap[key]) monthMap[key] = { month: key, income: 0, expense: 0 };
    if (tx.type === 'income') monthMap[key].income += tx.amount;
    else {
      monthMap[key].expense += tx.amount;
      catMap[tx.category] = (catMap[tx.category] ?? 0) + tx.amount;
    }
  }

  return {
    recent,
    totalIncome,
    totalExpenses,
    balance: totalIncome - totalExpenses,
    monthlyData: Object.values(monthMap),
    spendingByCategory: Object.entries(catMap)
      .map(([category, amount]) => ({ category, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6),
    pieData: [
      { name: 'Income', value: totalIncome, fill: 'var(--chart-1)' },
      { name: 'Expenses', value: totalExpenses, fill: 'var(--chart-4)' },
    ],
  };
}

interface Props {
  searchParams: Promise<{ month?: string }>;
}

export default async function DashboardPage({ searchParams }: Props) {
  const { month } = await searchParams;
  const {
    recent,
    totalIncome,
    totalExpenses,
    balance,
    monthlyData,
    spendingByCategory,
    pieData,
  } = await getDashboardData(month ?? null);

  const savingsRate =
    totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;
  const label = monthLabel(month);

  const kpis = [
    {
      label: 'Balance',
      value: formatCurrency(balance),
      sub: 'Net position',
      icon: Wallet,
      color: balance >= 0 ? 'text-primary' : 'text-red-500',
      bg: balance >= 0 ? 'bg-primary/10' : 'bg-red-100 dark:bg-red-900/30',
    },
    {
      label: 'Income',
      value: formatCurrency(totalIncome),
      sub: 'Total earned',
      icon: TrendingUp,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-100 dark:bg-emerald-900/30',
    },
    {
      label: 'Expenses',
      value: formatCurrency(totalExpenses),
      sub: 'Total spent',
      icon: TrendingDown,
      color: 'text-red-500 dark:text-red-400',
      bg: 'bg-red-100 dark:bg-red-900/30',
    },
    {
      label: 'Savings Rate',
      value: `${savingsRate.toFixed(1)}%`,
      sub: 'Of income saved',
      icon: TrendingUp,
      color:
        savingsRate >= 15
          ? 'text-primary'
          : 'text-amber-500 dark:text-amber-400',
      bg:
        savingsRate >= 15
          ? 'bg-primary/10'
          : 'bg-amber-100 dark:bg-amber-900/30',
    },
  ];

  return (
    <div className='flex-1 min-h-0 overflow-y-auto scrollbar-thin -mx-6 px-6 -my-6 py-6'>
      <div className='space-y-4 pb-6'>
        {/* Active filter indicator */}
        {month && (
          <div className='flex items-center gap-2'>
            <Badge
              variant='outline'
              className='text-xs gap-1.5'>
              Showing:{' '}
              <span className='font-semibold text-foreground'>{label}</span>
            </Badge>
          </div>
        )}

        {/* ── KPI strip ── */}
        <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
          {kpis.map((k) => (
            <Card key={k.label}>
              <CardContent className='px-4 py-3 flex items-center gap-3'>
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded ${k.bg}`}>
                  <k.icon className={`h-4 w-4 ${k.color}`} />
                </div>
                <div className='min-w-0'>
                  <p className='text-xs text-muted-foreground truncate'>
                    {k.label}
                  </p>
                  <p
                    className={`text-lg font-bold tabular-nums leading-tight ${k.color}`}>
                    {k.value}
                  </p>
                  <p className='text-[10px] text-muted-foreground'>{k.sub}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ── Row 2: area chart + donut — grid stretch makes both equal height ── */}
        <div className='grid gap-4 lg:grid-cols-3'>
          <Card className='lg:col-span-2'>
            <CardHeader className='px-5 pt-4 pb-0'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-sm font-semibold'>
                  Monthly Trend
                </CardTitle>
                <span className='text-xs text-muted-foreground'>
                  Income vs Expenses
                </span>
              </div>
            </CardHeader>
            <CardContent className='px-2 pb-3 pt-2'>
              <MonthlyChart
                data={monthlyData}
                height={220}
              />
            </CardContent>
          </Card>
          {/* flex flex-col so CardContent can grow and center the pie */}
          <Card className='flex flex-col'>
            <CardHeader className='px-5 pt-4 pb-0 shrink-0'>
              <CardTitle className='text-sm font-semibold'>Split</CardTitle>
            </CardHeader>
            <CardContent className='px-5 pb-5 pt-3 flex-1 flex items-center justify-center'>
              <IncomeExpensePie
                data={pieData}
                totalIncome={totalIncome}
                totalExpenses={totalExpenses}
              />
            </CardContent>
          </Card>
        </div>

        {/* ── Row 3: spending + recent — same height via grid stretch ── */}
        <div className='grid gap-4 lg:grid-cols-3'>
          {/* Spending card: flex-col so chart fills the height the Recent card sets */}
          <Card className='lg:col-span-2 flex flex-col'>
            <CardHeader className='px-5 pt-4 pb-0 shrink-0'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-sm font-semibold'>
                  Top Spending
                </CardTitle>
                <span className='text-xs text-muted-foreground'>
                  by category
                </span>
              </div>
            </CardHeader>
            <CardContent className='px-2 pb-3 pt-2 flex-1 min-h-0'>
              {/* height="100%" fills the flex-1 space driven by Recent card */}
              <SpendingBar
                data={spendingByCategory}
                height='100%'
              />
            </CardContent>
          </Card>

          {/* Recent: drives the row height via its content */}
          <Card className='flex flex-col'>
            <CardHeader className='px-4 pt-3.5 pb-0 shrink-0'>
              <div className='flex items-center justify-between'>
                <CardTitle className='text-sm font-semibold'>Recent</CardTitle>
                <Link href='/transactions'>
                  <Button
                    variant='ghost'
                    size='sm'
                    className='h-6 px-2 text-xs text-muted-foreground'>
                    All
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <Separator className='mt-3 shrink-0' />
            <CardContent className='p-0 flex-1'>
              {recent.length === 0 ? (
                <div className='flex flex-col items-center justify-center h-full py-8 text-center'>
                  <Wallet className='h-7 w-7 text-muted-foreground/30 mb-2' />
                  <p className='text-xs text-muted-foreground'>
                    No transactions{month ? ' this month' : ' yet'}
                  </p>
                </div>
              ) : (
                <ul className='divide-y divide-border/50'>
                  {recent.map((tx) => (
                    <li
                      key={tx.id}
                      className='flex items-center gap-2.5 px-4 py-2'>
                      {/* Colored dot instead of icon box — more compact */}
                      <span
                        className={`h-2 w-2 rounded-full shrink-0 ${
                          tx.type === 'income' ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                      />
                      <div className='flex-1 min-w-0'>
                        <p className='text-xs font-medium truncate leading-snug'>
                          {tx.title}
                        </p>
                        <p className='text-[10px] text-muted-foreground leading-snug'>
                          {tx.category} · {formatDate(tx.date)}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold shrink-0 tabular-nums ${
                          tx.type === 'income'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-red-500 dark:text-red-400'
                        }`}>
                        {tx.type === 'income' ? '+' : '−'}
                        {formatCurrency(tx.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

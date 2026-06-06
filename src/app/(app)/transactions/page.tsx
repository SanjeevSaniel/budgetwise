// SSR — fresh data on every request
import { db } from "@/lib/db";
import { formatCurrency } from "@/lib/utils";
import { monthFilter, monthLabel } from "@/lib/month-filter";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { TransactionForm } from "@/components/transaction-form";
import { TransactionsTable } from "@/components/transactions-table";
import { Plus, ArrowUpRight, ArrowDownRight, Wallet } from "lucide-react";
import type { Metadata } from "next";
import type { Transaction } from "@/lib/types";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Transactions" };

interface Props {
  searchParams: Promise<{ month?: string }>;
}

export default async function TransactionsPage({ searchParams }: Props) {
  const { month } = await searchParams;
  const where = monthFilter(month ?? null);
  const transactions = await db.transaction.findMany({ where, orderBy: { date: "desc" } });

  const totalIncome   = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance       = totalIncome - totalExpenses;

  return (
    <div className="flex flex-col gap-3 flex-1 min-h-0">

      {/* ── Action bar ── */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <p className="text-xs text-muted-foreground">
            {transactions.length} record{transactions.length !== 1 ? "s" : ""}
          </p>
          {month && (
            <Badge variant="outline" className="text-xs gap-1">
              <span className="text-muted-foreground">Month:</span>
              <span className="font-semibold text-foreground">{monthLabel(month)}</span>
            </Badge>
          )}
        </div>
        <Dialog>
          <DialogTrigger
            render={
              <Button size="sm" className="gap-1.5 h-8 text-xs px-3">
                <Plus className="h-3.5 w-3.5" />
                Add Transaction
              </Button>
            }
          />
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>New Transaction</DialogTitle>
            </DialogHeader>
            <TransactionForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* ── Compact stat strip ── */}
      <div className="grid grid-cols-3 gap-2 shrink-0">
        <div className="flex items-center gap-2.5 rounded-md border border-emerald-200/70 bg-emerald-50/60 px-3 py-2 dark:border-emerald-900/40 dark:bg-emerald-900/10">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-emerald-100 dark:bg-emerald-900/40">
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700/70 dark:text-emerald-500">Income</p>
            <p className="text-sm font-semibold tabular-nums text-emerald-700 dark:text-emerald-400 leading-tight">{formatCurrency(totalIncome)}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-md border border-red-200/70 bg-red-50/60 px-3 py-2 dark:border-red-900/40 dark:bg-red-900/10">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-red-100 dark:bg-red-900/40">
            <ArrowDownRight className="h-3.5 w-3.5 text-red-500 dark:text-red-400" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-red-600/70 dark:text-red-500">Expenses</p>
            <p className="text-sm font-semibold tabular-nums text-red-600 dark:text-red-400 leading-tight">{formatCurrency(totalExpenses)}</p>
          </div>
        </div>

        <div className={`flex items-center gap-2.5 rounded-md border px-3 py-2 ${
          balance >= 0
            ? "border-primary/25 bg-primary/5 dark:border-primary/20 dark:bg-primary/5"
            : "border-red-200/70 bg-red-50/60 dark:border-red-900/40 dark:bg-red-900/10"
        }`}>
          <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${balance >= 0 ? "bg-primary/10" : "bg-red-100 dark:bg-red-900/40"}`}>
            <Wallet className={`h-3.5 w-3.5 ${balance >= 0 ? "text-primary" : "text-red-500"}`} />
          </div>
          <div>
            <p className={`text-[10px] font-semibold uppercase tracking-wider leading-tight ${balance >= 0 ? "text-primary/70" : "text-red-600/70 dark:text-red-500"}`}>Balance</p>
            <p className={`text-sm font-semibold tabular-nums leading-tight ${balance >= 0 ? "text-primary" : "text-red-600 dark:text-red-400"}`}>{formatCurrency(balance)}</p>
          </div>
        </div>
      </div>

      {/* ── Interactive table (client component) ── */}
      <TransactionsTable transactions={transactions as unknown as Transaction[]} />
    </div>
  );
}

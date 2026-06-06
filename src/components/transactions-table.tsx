"use client";

import { useState, useMemo } from "react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { getCategoryColor, INCOME_COLOR } from "@/lib/category-colors";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EditTransactionDialog } from "@/components/edit-transaction-dialog";
import { DeleteTransactionButton } from "@/components/delete-transaction-button";
import {
  ArrowUpRight,
  ArrowDownRight,
  Receipt,
  Search,
  ArrowUpDown,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import type { Transaction } from "@/lib/types";

type SortKey = "date" | "amount" | "title" | "category";
type SortDir = "asc" | "desc";

const PAGE_SIZE_OPTIONS = [10, 20, 50];

const CATEGORIES = [
  "All","Salary","Freelance","Investment","Business","Gift",
  "Food","Rent","Transport","Utilities","Shopping",
  "Healthcare","Entertainment","Education","Other",
];

interface TransactionsTableProps {
  transactions: Transaction[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const [search,     setSearch]     = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [catFilter,  setCatFilter]  = useState("All");
  const [sortKey,    setSortKey]    = useState<SortKey>("date");
  const [sortDir,    setSortDir]    = useState<SortDir>("desc");
  const [page,       setPage]       = useState(1);
  const [pageSize,   setPageSize]   = useState(10);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
    setPage(1);
  }

  // Reset page when filters change
  function handleSearch(v: string)           { setSearch(v);  setPage(1); }
  function handleType(v: string | null)      { if (v) { setTypeFilter(v); setPage(1); } }
  function handleCat(v: string | null)       { if (v) { setCatFilter(v);  setPage(1); } }
  function handlePageSize(v: string | null)  { if (v) { setPageSize(Number(v)); setPage(1); } }

  const filtered = useMemo(() => {
    let rows = [...transactions];
    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (t) => t.title.toLowerCase().includes(q) ||
               t.category.toLowerCase().includes(q) ||
               (t.description ?? "").toLowerCase().includes(q)
      );
    }
    if (typeFilter !== "all") rows = rows.filter((t) => t.type === typeFilter);
    if (catFilter  !== "All") rows = rows.filter((t) => t.category === catFilter);
    rows.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "date")     cmp = new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sortKey === "amount")   cmp = a.amount - b.amount;
      if (sortKey === "title")    cmp = a.title.localeCompare(b.title);
      if (sortKey === "category") cmp = a.category.localeCompare(b.category);
      return sortDir === "asc" ? cmp : -cmp;
    });
    return rows;
  }, [transactions, search, typeFilter, catFilter, sortKey, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage   = Math.min(page, totalPages);
  const start      = (safePage - 1) * pageSize;
  const paged      = filtered.slice(start, start + pageSize);

  function SortIcon({ col }: { col: SortKey }) {
    if (sortKey !== col) return <ArrowUpDown className="h-3 w-3 ml-1 opacity-35" />;
    return sortDir === "asc"
      ? <ChevronUp   className="h-3 w-3 ml-1 text-primary" />
      : <ChevronDown className="h-3 w-3 ml-1 text-primary" />;
  }

  return (
    <div className="flex flex-col flex-1 min-h-0 rounded-md border border-border bg-card overflow-hidden" style={{ minHeight: 0 }}>

      {/* ── Filter bar ── */}
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 border-b border-border bg-muted/20 shrink-0">
        <div className="relative flex-1 min-w-[160px] max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search…"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="h-7 pl-7 text-xs"
          />
        </div>
        <Select value={typeFilter} onValueChange={handleType}>
          <SelectTrigger className="h-7 w-[110px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="income">Income</SelectItem>
            <SelectItem value="expense">Expense</SelectItem>
          </SelectContent>
        </Select>
        <Select value={catFilter} onValueChange={handleCat}>
          <SelectTrigger className="h-7 w-[130px] text-xs"><SelectValue /></SelectTrigger>
          <SelectContent>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
        <span className="ml-auto text-[11px] text-muted-foreground whitespace-nowrap">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* ── Fixed thead ── */}
      <div className="shrink-0 border-b border-border bg-muted/30">
        <table className="w-full table-fixed text-sm">
          <colgroup>
            <col style={{ width: "34%" }} /><col style={{ width: "14%" }} />
            <col style={{ width: "15%" }} /><col style={{ width: "13%" }} />
            <col style={{ width: "14%" }} /><col style={{ width: "10%" }} />
          </colgroup>
          <thead>
            <tr>
              <th className="pl-4 pr-2 py-2 text-left text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer select-none" onClick={() => toggleSort("title")}>
                <span className="inline-flex items-center">Transaction<SortIcon col="title" /></span>
              </th>
              <th className="px-2 py-2 text-left text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer select-none" onClick={() => toggleSort("category")}>
                <span className="inline-flex items-center">Category<SortIcon col="category" /></span>
              </th>
              <th className="px-2 py-2 text-left text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer select-none" onClick={() => toggleSort("date")}>
                <span className="inline-flex items-center">Date<SortIcon col="date" /></span>
              </th>
              <th className="px-2 py-2 text-left text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">Type</th>
              <th className="px-2 py-2 text-right text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground cursor-pointer select-none" onClick={() => toggleSort("amount")}>
                <span className="inline-flex items-center justify-end w-full">Amount<SortIcon col="amount" /></span>
              </th>
              <th className="pr-3 py-2" />
            </tr>
          </thead>
        </table>
      </div>

      {/* ── Scrollable body ── */}
      {paged.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 py-16 text-center flex-1">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-muted">
            <Receipt className="h-5 w-5 text-muted-foreground/40" />
          </div>
          <p className="text-sm font-medium">No transactions found</p>
          <p className="text-xs text-muted-foreground">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="overflow-y-auto scrollbar-thin flex-1 min-h-0">
          <table className="w-full table-fixed text-sm">
            <colgroup>
              <col style={{ width: "34%" }} /><col style={{ width: "14%" }} />
              <col style={{ width: "15%" }} /><col style={{ width: "13%" }} />
              <col style={{ width: "14%" }} /><col style={{ width: "10%" }} />
            </colgroup>
            <tbody>
              {paged.map((tx, i) => {
                const catColor  = getCategoryColor(tx.category);
                const iconColor = tx.type === "income" ? INCOME_COLOR : catColor;
                return (
                  <tr key={tx.id} className={`group cursor-default transition-colors hover:bg-muted/40 ${i !== paged.length - 1 ? "border-b border-border/50" : ""}`}>
                    <td className="pl-4 pr-2 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded ${iconColor.bg}`}>
                          {tx.type === "income"
                            ? <ArrowUpRight   className={`h-3.5 w-3.5 ${iconColor.text}`} />
                            : <ArrowDownRight className={`h-3.5 w-3.5 ${iconColor.text}`} />}
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-[13px] truncate leading-snug">{tx.title}</p>
                          {tx.description && <p className="text-[11px] text-muted-foreground truncate leading-snug">{tx.description}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-2 py-2.5">
                      <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset ${catColor.badge}`}>
                        {tx.category}
                      </span>
                    </td>
                    <td className="px-2 py-2.5 text-[12px] text-muted-foreground whitespace-nowrap">{formatDate(tx.date)}</td>
                    <td className="px-2 py-2.5">
                      {tx.type === "income" ? (
                        <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400 dark:ring-emerald-800">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />Income
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium bg-red-50 text-red-600 ring-1 ring-inset ring-red-200 dark:bg-red-900/20 dark:text-red-400 dark:ring-red-800">
                          <span className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0" />Expense
                        </span>
                      )}
                    </td>
                    <td className="px-2 py-2.5 text-right">
                      <span className={`font-semibold text-[13px] tabular-nums ${
                        tx.type === "income"
                          ? "text-emerald-600 dark:text-emerald-400"
                          : tx.amount === 0
                          ? "text-yellow-600 dark:text-yellow-400"
                          : "text-red-500 dark:text-red-400"
                      }`}>
                        {tx.type === "income" ? "+" : "−"}{formatCurrency(tx.amount)}
                      </span>
                    </td>
                    <td className="pr-2 py-2.5">
                      <div className="flex items-center justify-end gap-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <EditTransactionDialog transaction={tx} />
                        <DeleteTransactionButton id={tx.id} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Pagination bar ── */}
      <div className="shrink-0 flex items-center justify-between gap-3 border-t border-border px-3 py-2 bg-muted/10">
        {/* Page size selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground hidden sm:inline">Rows</span>
          <Select value={String(pageSize)} onValueChange={handlePageSize}>
            <SelectTrigger className="h-7 w-[64px] text-xs"><SelectValue /></SelectTrigger>
            <SelectContent>
              {PAGE_SIZE_OPTIONS.map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Page info */}
        <span className="text-xs text-muted-foreground tabular-nums">
          {filtered.length === 0 ? "0 results" : `${start + 1}–${Math.min(start + pageSize, filtered.length)} of ${filtered.length}`}
        </span>

        {/* Navigation */}
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={safePage === 1} onClick={() => setPage(1)} aria-label="First page">
            <ChevronsLeft className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={safePage === 1} onClick={() => setPage((p) => p - 1)} aria-label="Previous page">
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>

          {/* Page number pills */}
          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - safePage) <= 1)
              .reduce<(number | "…")[]>((acc, p, idx, arr) => {
                if (idx > 0 && (p as number) - (arr[idx - 1] as number) > 1) acc.push("…");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "…" ? (
                  <span key={`ellipsis-${i}`} className="px-1 text-xs text-muted-foreground">…</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p as number)}
                    className={`h-7 min-w-[28px] px-2 rounded text-xs font-medium transition-colors cursor-pointer ${
                      safePage === p
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {p}
                  </button>
                )
              )
            }
          </div>

          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={safePage === totalPages} onClick={() => setPage((p) => p + 1)} aria-label="Next page">
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" disabled={safePage === totalPages} onClick={() => setPage(totalPages)} aria-label="Last page">
            <ChevronsRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

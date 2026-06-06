"use client";

import { useRef, useState, useTransition } from "react";
import { addTransaction, updateTransaction } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight, IndianRupee, Tag, CalendarDays, FileText, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import type { Transaction } from "@/lib/types";

const INCOME_CATEGORIES = ["Salary", "Freelance", "Investment", "Business", "Gift", "Other"];
const EXPENSE_CATEGORIES = ["Food", "Rent", "Transport", "Utilities", "Shopping", "Healthcare", "Entertainment", "Education", "Other"];

interface TransactionFormProps {
  transaction?: Transaction;
  onSuccess?: () => void;
}

export function TransactionForm({ transaction, onSuccess }: TransactionFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();
  const [type, setType] = useState<string>(transaction?.type ?? "expense");
  const [category, setCategory] = useState<string>(transaction?.category ?? "");

  const categories = type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const rawForm = new FormData(e.currentTarget);
    rawForm.set("type", type);
    rawForm.set("category", category);

    startTransition(async () => {
      const result = transaction
        ? await updateTransaction(transaction.id, rawForm)
        : await addTransaction(rawForm);

      if (result.success) {
        toast.success(result.message ?? "Done!");
        if (!transaction) {
          formRef.current?.reset();
          setType("expense");
          setCategory("");
        }
        onSuccess?.();
      } else {
        toast.error(result.error ?? "Something went wrong");
      }
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">

      {/* Type toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-xl bg-muted p-1">
        {(["expense", "income"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => { setType(t); setCategory(""); }}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium transition-all duration-200",
              type === t
                ? t === "income"
                  ? "bg-card text-emerald-600 shadow-sm dark:text-emerald-400"
                  : "bg-card text-red-500 shadow-sm dark:text-red-400"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t === "income"
              ? <ArrowUpRight className="h-4 w-4" />
              : <ArrowDownRight className="h-4 w-4" />
            }
            {t === "income" ? "Income" : "Expense"}
          </button>
        ))}
      </div>

      {/* Title + Amount */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Title
          </Label>
          <Input
            id="title"
            name="title"
            placeholder="e.g. Grocery run"
            defaultValue={transaction?.title}
            className="h-10"
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="amount" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Amount
          </Label>
          <div className="relative">
            <IndianRupee className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="amount"
              name="amount"
              type="number"
              min="1"
              step="0.01"
              placeholder="0.00"
              defaultValue={transaction?.amount}
              className="h-10 pl-8"
              required
            />
          </div>
        </div>
      </div>

      {/* Category + Date */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
            <Tag className="h-3 w-3" /> Category
          </Label>
          <Select
            value={category}
            onValueChange={(val) => { if (val) setCategory(val); }}
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="date" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
            <CalendarDays className="h-3 w-3" /> Date
          </Label>
          <Input
            id="date"
            name="date"
            type="date"
            className="h-10"
            defaultValue={
              transaction?.date
                ? new Date(transaction.date).toISOString().split("T")[0]
                : new Date().toISOString().split("T")[0]
            }
          />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label htmlFor="description" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground flex items-center gap-1.5">
          <FileText className="h-3 w-3" /> Note (optional)
        </Label>
        <Input
          id="description"
          name="description"
          placeholder="Any additional notes..."
          defaultValue={transaction?.description ?? ""}
          className="h-10"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className={cn(
          "w-full h-10 font-semibold gap-2",
          type === "income"
            ? "bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-600 dark:hover:bg-emerald-700"
            : "bg-red-500 hover:bg-red-600 text-white dark:bg-red-500 dark:hover:bg-red-600"
        )}
      >
        {isPending ? (
          <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
        ) : (
          transaction ? "Update Transaction" : `Add ${type === "income" ? "Income" : "Expense"}`
        )}
      </Button>
    </form>
  );
}

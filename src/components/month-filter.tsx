"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_FULL  = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function toValue(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}`;
}

export function MonthFilter() {
  const router       = useRouter();
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const current      = searchParams.get("month") ?? "";

  const now       = new Date();
  const [viewYear, setViewYear] = useState(() => {
    if (current) return parseInt(current.split("-")[0]);
    return now.getFullYear();
  });
  const [open, setOpen] = useState(false);

  // Parse current selection
  const selectedYear  = current ? parseInt(current.split("-")[0]) : null;
  const selectedMonth = current ? parseInt(current.split("-")[1]) - 1 : null;

  const setMonth = useCallback(
    (value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set("month", value);
      else params.delete("month");
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
      setOpen(false);
    },
    [router, pathname, searchParams]
  );

  // Label shown in trigger
  const triggerLabel = current && selectedYear !== null && selectedMonth !== null
    ? `${MONTH_FULL[selectedMonth]} ${selectedYear}`
    : "All months";

  const isActive = !!current;

  // Don't allow future months
  function isDisabled(year: number, month: number) {
    if (year < 2026) return true;
    return year > now.getFullYear() || (year === now.getFullYear() && month > now.getMonth());
  }

  return (
    <div className="flex items-center gap-1">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              variant="outline"
              size="sm"
              className={cn(
                "h-7 gap-1.5 text-xs border-dashed font-normal",
                isActive && "border-primary/50 bg-primary/5 text-primary font-medium"
              )}
            >
              <CalendarDays className="h-3.5 w-3.5" />
              {triggerLabel}
            </Button>
          }
        />

        <PopoverContent className="w-72 p-3">
          {/* Year navigation */}
          <div className="flex items-center justify-between mb-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewYear((y) => y - 1)}
              disabled={viewYear <= 2026}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-semibold">{viewYear}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewYear((y) => y + 1)}
              disabled={viewYear >= now.getFullYear()}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Month grid */}
          <div className="grid grid-cols-4 gap-1">
            {MONTH_NAMES.map((name, i) => {
              const disabled = isDisabled(viewYear, i);
              const selected = selectedYear === viewYear && selectedMonth === i;
              return (
                <button
                  key={i}
                  disabled={disabled}
                  onClick={() => setMonth(toValue(viewYear, i))}
                  className={cn(
                    "rounded px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted text-foreground",
                    disabled && "opacity-30 cursor-not-allowed pointer-events-none"
                  )}
                >
                  {name}
                </button>
              );
            })}
          </div>

          {/* Clear / All months */}
          {isActive && (
            <div className="mt-3 pt-2 border-t border-border">
              <button
                onClick={() => setMonth(null)}
                className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-center py-1 rounded hover:bg-muted"
              >
                Clear — show all months
              </button>
            </div>
          )}
        </PopoverContent>
      </Popover>

      {/* Quick clear X */}
      {isActive && (
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-foreground"
          onClick={() => setMonth(null)}
          aria-label="Clear month filter"
        >
          <X className="h-3 w-3" />
        </Button>
      )}
    </div>
  );
}

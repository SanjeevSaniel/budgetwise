"use client";

import { Suspense } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { usePathname } from "next/navigation";
import { TrendingUp, LayoutDashboard, ArrowLeftRight, BarChart3 } from "lucide-react";
import { MonthFilter } from "@/components/month-filter";

const pageMeta: Record<string, { title: string; description: string; Icon: React.ElementType }> = {
  "/dashboard":    { title: "Dashboard",    description: "Live financial overview",      Icon: LayoutDashboard },
  "/transactions": { title: "Transactions", description: "All income & expense records", Icon: ArrowLeftRight },
  "/reports":      { title: "Reports",      description: "Insights & spending analysis", Icon: BarChart3 },
};

export function AppHeader() {
  const pathname = usePathname();
  const meta = pageMeta[pathname] ?? { title: "Mintly", description: "", Icon: TrendingUp };

  return (
    <header className="sticky top-0 z-40 flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background/95 backdrop-blur-md px-4">
      {/* Sidebar toggle */}
      <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
      <Separator orientation="vertical" className="h-5 bg-border" />

      {/* Page icon + title */}
      <div className="flex items-center gap-2 min-w-0">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-primary/10 shrink-0">
          <meta.Icon className="h-3.5 w-3.5 text-primary" />
        </div>
        <span className="font-semibold text-sm leading-none truncate">{meta.title}</span>
        <span className="text-xs text-muted-foreground hidden md:inline leading-none truncate">
          {meta.description}
        </span>
      </div>

      {/* Month filter — pushed to the right */}
      <div className="ml-auto">
        <Suspense fallback={<div className="h-7 w-[155px] rounded border border-dashed border-border bg-muted/30 animate-pulse" />}>
          <MonthFilter />
        </Suspense>
      </div>
    </header>
  );
}

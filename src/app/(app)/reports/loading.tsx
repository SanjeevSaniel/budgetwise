import { Skeleton } from "@/components/ui/skeleton";

export default function ReportsLoading() {
  return (
    <div className="space-y-4 pb-6 animate-in fade-in duration-300">
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card px-4 py-3 flex items-center gap-3">
            <Skeleton className="h-8 w-8 rounded shrink-0" />
            <div className="space-y-1.5 flex-1">
              <Skeleton className="h-3 w-16" />
              <Skeleton className="h-5 w-20" />
            </div>
          </div>
        ))}
      </div>
      {/* Monthly chart */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-3">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-[220px] w-full rounded-lg" />
      </div>
      {/* Donut + radial */}
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 2 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5 space-y-3">
            <Skeleton className="h-4 w-28" />
            <div className="flex items-center gap-6 pt-1">
              <Skeleton className="h-[110px] w-[110px] rounded-full shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-6 w-28" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-3 w-16" />
                <div className="space-y-1.5 pt-1">
                  {Array.from({ length: 3 }).map((_, j) => <Skeleton key={j} className="h-3 w-full" />)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Category chart */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-px w-full" />
        <Skeleton className="h-[240px] w-full rounded-lg" />
      </div>
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export default function TransactionsLoading() {
  return (
    <div className="flex flex-col gap-3 h-full animate-in fade-in duration-300">
      {/* Action bar */}
      <div className="flex items-center justify-between shrink-0">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-8 w-36" />
      </div>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 shrink-0">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2.5 rounded-md border border-border bg-card px-3 py-2">
            <Skeleton className="h-7 w-7 rounded shrink-0" />
            <div className="space-y-1">
              <Skeleton className="h-2.5 w-12" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
        ))}
      </div>
      {/* Table shell */}
      <div className="flex-1 rounded-md border border-border bg-card overflow-hidden">
        {/* Filter bar */}
        <div className="flex gap-2 px-3 py-2 border-b border-border bg-muted/20">
          <Skeleton className="h-7 w-44" />
          <Skeleton className="h-7 w-28" />
          <Skeleton className="h-7 w-32" />
        </div>
        {/* Header */}
        <div className="border-b border-border px-4 py-2.5 bg-muted/30 flex gap-6">
          {["34%","14%","15%","13%","14%"].map((w, i) => (
            <Skeleton key={i} className="h-3" style={{ width: w }} />
          ))}
        </div>
        {/* Rows */}
        <div className="divide-y divide-border/50">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-4 py-2.5" style={{ animationDelay: `${i * 40}ms` }}>
              <Skeleton className="h-7 w-7 rounded shrink-0" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-3.5 w-1/3" />
              </div>
              <Skeleton className="h-5 w-20 rounded" />
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-3.5 w-20 ml-auto" />
            </div>
          ))}
        </div>
        {/* Pagination */}
        <div className="flex items-center justify-between px-3 py-2 border-t border-border">
          <Skeleton className="h-7 w-20" />
          <Skeleton className="h-4 w-32" />
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-7 w-7 rounded" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

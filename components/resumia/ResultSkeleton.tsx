import { Skeleton } from "@/components/ui/skeleton";

export function ResultSkeleton() {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-3 w-16 bg-slate-700" />
        <Skeleton className="h-8 w-3/4 bg-slate-700" />
      </div>

      <Skeleton className="h-28 w-full rounded-xl bg-slate-800" />

      <div className="space-y-3">
        <Skeleton className="h-3 w-20 bg-slate-700" />
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full rounded-lg bg-slate-800" />
        ))}
      </div>

      <div className="space-y-3">
        <Skeleton className="h-3 w-24 bg-slate-700" />
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-28 rounded-full bg-slate-700" />
          ))}
        </div>
      </div>
    </div>
  );
}

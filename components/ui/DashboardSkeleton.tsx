import { Skeleton } from "@/components/ui/Skeleton";

export function DashboardSkeleton() {
  return (
    <>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 rounded-[40px] border border-muted-clay/35 bg-[#fff7ec]/95 p-5 shadow-[0_16px_44px_rgba(30,28,26,0.09)] animate-rise-in md:p-6">
        <Skeleton className="h-3.5 w-44" />
        <Skeleton className="h-9 w-56" />
        <Skeleton className="h-4 w-72" />
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-20" />
        </div>
      </div>

      {/* Stats + composer section */}
      <div className="mb-6 rounded-[40px] border border-muted-clay/35 bg-[#fff7ec]/95 p-5 shadow-[0_14px_34px_rgba(30,28,26,0.08)] animate-rise-in [animation-delay:0.08s] md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Skeleton className="h-7 w-52" />
          <Skeleton className="h-8 w-36 rounded-full" />
        </div>

        {/* Stat cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
            <Skeleton className="h-3 w-20 mb-2" />
            <Skeleton className="h-8 w-12" />
          </div>
          <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
            <Skeleton className="h-3 w-20 mb-2" />
            <Skeleton className="h-8 w-10" />
          </div>
          <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
            <Skeleton className="h-3 w-16 mb-2" />
            <Skeleton className="h-8 w-14 mb-2" />
            <Skeleton className="h-2 w-full rounded-full" />
          </div>
        </div>

        {/* Composer form */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4">
          <Skeleton className="h-11" />
          <Skeleton className="h-11" />
          <Skeleton className="h-11 md:col-span-2" />
          <Skeleton className="h-11 md:col-span-4" />
        </div>

        {/* Subject pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-7 w-20 rounded-full" />
          ))}
        </div>
      </div>

      {/* Day columns grid */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-[32px] border border-muted-clay/35 bg-[#fff7ec]/95 p-4 shadow-[0_10px_24px_rgba(30,28,26,0.08)] animate-rise-in"
            style={{ animationDelay: `${0.1 + i * 0.06}s` }}
          >
            {/* Day header */}
            <div className="mb-3 flex items-center justify-between">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>

            {/* Day progress bar */}
            <Skeleton className="mb-3 h-1.5 w-full rounded-full" />

            {/* Task placeholders */}
            <div className="space-y-2">
              <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-24" />
                    <Skeleton className="h-3.5 w-36" />
                  </div>
                  <Skeleton className="h-7 w-14 rounded-full" />
                </div>
                <Skeleton className="mt-2 h-7 w-32" />
              </div>
              <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-20" />
                    <Skeleton className="h-3.5 w-40" />
                  </div>
                  <Skeleton className="h-7 w-14 rounded-full" />
                </div>
                <Skeleton className="mt-2 h-7 w-32" />
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

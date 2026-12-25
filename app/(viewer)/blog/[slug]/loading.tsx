import { Skeleton } from "@/components/ui/skeleton";

export default function BlogDetailLoading() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-8 w-20 rounded-md" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-16 rounded-md" />
            <Skeleton className="size-9 rounded-md" />
          </div>
        </div>
        <div className="h-[2px] w-full bg-transparent" />
      </header>

      <main className="flex-1 pb-20">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl xl:grid xl:max-w-none xl:grid-cols-[minmax(0,48rem)_15rem] xl:items-start xl:justify-between xl:gap-12">
            <div className="min-w-0">
              <div className="mb-5 flex items-center gap-3">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-4 w-20" />
              </div>

              <Skeleton className="h-10 w-5/6 sm:h-12" />
              <Skeleton className="mt-3 h-10 w-2/3 sm:h-12" />

              <div className="mt-8 border-t border-border/70" />

              <div className="mt-9 space-y-5">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-11/12" />
                <Skeleton className="h-5 w-4/5" />

                <Skeleton className="mt-8 h-7 w-2/5" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-3/4" />

                <Skeleton className="my-4 h-44 w-full rounded-xl" />

                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
              </div>
            </div>

            <aside className="hidden space-y-3 xl:block">
              <Skeleton className="h-4 w-24" />
              <div className="space-y-2.5 border-l border-border/80 pl-3.5">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-32" />
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}

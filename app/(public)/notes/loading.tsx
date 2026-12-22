import { NOTES_BATCH_SIZE } from "@/types/notion.types";
import { PageHeader } from "@/components/common/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import { siteConfig } from "@/config";

export default function NotesLoading() {
  return (
    <>
      <PageHeader
        title={siteConfig.notes.title}
        subtitle={siteConfig.notes.description}
        prefix="My"
      />

      <div className="mx-auto max-w-(--max-width) px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2" aria-hidden="true">
          {Array.from({ length: NOTES_BATCH_SIZE }, (_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-2xl border bg-card p-4 sm:gap-6 sm:p-6"
            >
              <Skeleton className="h-17 w-13 rounded-md sm:h-20 sm:w-16" />
              <div className="grow space-y-3">
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

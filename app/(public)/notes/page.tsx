import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { InfiniteNotes } from "@/components/common/infinite-notes";
import { getNotesBatch } from "@/services/notion.service";
import { siteConfig } from "@/config";

export const metadata: Metadata = {
  title: `My ${siteConfig.notes.title}`,
  description: siteConfig.notes.description,
  openGraph: {
    title: `My ${siteConfig.notes.title}`,
    description: siteConfig.notes.description,
  },
};

export const revalidate = 60;

export default async function NotesPage() {
  const batch = await getNotesBatch();

  return (
    <>
      <PageHeader
        title={siteConfig.notes.title}
        subtitle={siteConfig.notes.description}
        prefix="My"
      />

      <div className="mx-auto max-w-(--max-width) px-4 pb-20 sm:px-6 lg:px-8">
        {batch.notes.length > 0 ? (
          <InfiniteNotes initialBatch={batch} />
        ) : (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            <p>No notebooks yet.</p>
          </div>
        )}
      </div>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import { NoteCard } from "./note-card";
import { PaginationControls } from "./pagination-controls";
import type { NoteSummary, NotesBatch } from "@/types/notion.types";

export function InfiniteNotes({ initialBatch }: { initialBatch: NotesBatch }) {
  const [pagesCache, setPagesCache] = useState<Record<number, NoteSummary[]>>({
    1: initialBatch.notes,
  });
  const [totalPages, setTotalPages] = useState(initialBatch.totalPages);
  const [currentPage, setCurrentPage] = useState(1);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const gridRef = useRef<HTMLDivElement>(null);

  const notes = pagesCache[currentPage] ?? [];

  async function goToPage(page: number) {
    if (
      page < 1 ||
      page > totalPages ||
      page === currentPage ||
      status === "loading"
    ) {
      return;
    }

    if (pagesCache[page]) {
      setCurrentPage(page);
      setStatus("idle");
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch(`/api/notes?page=${page}`);
      if (!response.ok) throw new Error("Failed to fetch notes");
      const batch: NotesBatch = await response.json();
      setPagesCache((prev) => ({ ...prev, [page]: batch.notes }));
      setTotalPages(batch.totalPages);
      setCurrentPage(page);
      setStatus("idle");
      gridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      <div
        ref={gridRef}
        className="grid scroll-mt-24 gap-4 md:grid-cols-2"
        aria-live="polite"
      >
        {notes.map((note) => (
          <NoteCard key={note._id} note={note} />
        ))}
      </div>

      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        isLoading={status === "loading"}
        errorMessage={
          status === "error"
            ? "Couldn’t load that page. Please try again."
            : null
        }
        ariaLabel="Notes pagination"
      />
    </>
  );
}

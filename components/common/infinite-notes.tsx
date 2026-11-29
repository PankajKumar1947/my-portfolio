"use client";

import { useEffect, useState, useRef } from "react";
import { NoteCard } from "./note-card";
import type { NotionNote } from "@/types/notion.types";
import { Loader } from "./loader";

interface InfiniteNotesProps {
  initialNotes: NotionNote[];
}

export function InfiniteNotes({ initialNotes }: InfiniteNotesProps) {
  const [displayedNotes, setDisplayedNotes] = useState<NotionNote[]>([]);
  const loaderRef = useRef<HTMLDivElement>(null);

  const limit = 4;
  const hasMore = displayedNotes.length < initialNotes.length;

  useEffect(() => {
    setDisplayedNotes(initialNotes.slice(0, limit));
  }, [initialNotes]);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => {
            setDisplayedNotes((prev) => [
              ...prev,
              ...initialNotes.slice(prev.length, prev.length + limit),
            ]);
          }, 400);
        }
      },
      { threshold: 0.1 }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => observer.disconnect();
  }, [hasMore, initialNotes]);

  return (
    <div className="flex flex-col gap-12 w-full">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {displayedNotes.map((note) => (
          <NoteCard key={note._id} note={note} />
        ))}
      </div>

      {hasMore && (
        <div ref={loaderRef} className="flex justify-center py-6">
          <Loader />
        </div>
      )}
    </div>
  );
}

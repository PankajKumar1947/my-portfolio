"use client";

import { useEffect, useRef, useState } from "react";
import { NoteCard } from "./note-card";
import type { NotesBatch } from "@/types/notion.types";

export function InfiniteNotes({ initialBatch }: { initialBatch: NotesBatch }) {
  const [{ notes, nextCursor }, setBatch] = useState(initialBatch);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = trigger.current;
    if (!button || status !== "idle" || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setStatus("loading");
    });
    observer.observe(button);
    return () => observer.disconnect();
  }, [status, nextCursor]);

  useEffect(() => {
    if (status !== "loading" || !nextCursor) return;
    const controller = new AbortController();
    async function load(cursor: string) {
      try {
        const response = await fetch(
          `/api/notes?after=${encodeURIComponent(cursor)}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Failed to fetch notes");
        const batch: NotesBatch = await response.json();
        setBatch((previous) => ({
          ...batch,
          notes: [...previous.notes, ...batch.notes],
        }));
        setStatus("idle");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    load(nextCursor);
    return () => controller.abort();
  }, [status, nextCursor]);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2" aria-live="polite">
        {notes.map((note) => (
          <NoteCard key={note._id} note={note} />
        ))}
      </div>
      {nextCursor && (
        <button
          ref={trigger}
          type="button"
          disabled={status === "loading"}
          onClick={() => setStatus("loading")}
          className="mx-auto mt-8 block cursor-pointer rounded-xl border bg-card px-5 py-3 text-sm font-medium hover:border-primary"
        >
          {status === "error"
            ? "Couldn’t load notes. Try again"
            : status === "loading"
              ? "Loading notes…"
              : "Load more notes"}
        </button>
      )}
    </>
  );
}

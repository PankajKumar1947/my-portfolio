"use client";

import { useRef, useState, type ReactNode } from "react";
import { PaginationControls } from "./pagination-controls";

interface InfiniteBlogsProps {
  children: ReactNode[];
  batchSize: number;
  moreLabel?: string;
}

export function InfiniteBlogs({ children, batchSize }: InfiniteBlogsProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const topRef = useRef<HTMLSpanElement>(null);

  const totalPages = Math.max(1, Math.ceil(children.length / batchSize));
  const start = (currentPage - 1) * batchSize;
  const visibleChildren = children.slice(start, start + batchSize);

  function goToPage(page: number) {
    if (page < 1 || page > totalPages || page === currentPage) return;
    setCurrentPage(page);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <span ref={topRef} className="sr-only col-span-full scroll-mt-24" />
      {visibleChildren}
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        ariaLabel="Blog pagination"
        className="col-span-full mt-6"
      />
    </>
  );
}

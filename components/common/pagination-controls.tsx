"use client";

import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isLoading?: boolean;
  errorMessage?: string | null;
  ariaLabel?: string;
  className?: string;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
  isLoading = false,
  errorMessage,
  ariaLabel = "Pagination",
  className,
}: PaginationControlsProps) {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label={ariaLabel}
      className={cn("mt-10 flex flex-col items-center gap-3", className)}
    >
      {errorMessage && (
        <p className="text-xs text-destructive">{errorMessage}</p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage <= 1 || isLoading}
          onClick={() => onPageChange(currentPage - 1)}
          className="h-9 rounded-lg px-3"
        >
          <ChevronLeft />
          Prev
        </Button>

        <div className="flex items-center gap-1.5">
          {pageNumbers.map((page) => {
            const isActive = page === currentPage;
            return (
              <Button
                key={page}
                type="button"
                variant={isActive ? "brand" : "outline"}
                size="sm"
                disabled={isLoading}
                aria-current={isActive ? "page" : undefined}
                onClick={() => onPageChange(page)}
                className="size-9 rounded-lg p-0"
              >
                {page}
              </Button>
            );
          })}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={currentPage >= totalPages || isLoading}
          onClick={() => onPageChange(currentPage + 1)}
          className="h-9 rounded-lg px-3"
        >
          {isLoading ? (
            <Loader2 className="animate-spin" />
          ) : (
            <>
              Next
              <ChevronRight />
            </>
          )}
        </Button>
      </div>
    </nav>
  );
}

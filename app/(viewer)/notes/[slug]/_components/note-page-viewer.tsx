"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  Link2,
  List,
  X,
} from "lucide-react";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { MarkdownContent } from "@/components/common/markdown-content";
import {
  TableOfContents,
  type TocHeading,
} from "@/components/common/table-of-contents";
import { cn } from "@/lib/utils";
import type { NotionNote, NotionNotePage } from "@/types/notion.types";

interface NotePageViewerProps {
  note: NotionNote;
  initialPageId: string;
  content: string;
}

export function NotePageViewer({
  note,
  initialPageId,
  content,
}: NotePageViewerProps) {
  const articleRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [progress, setProgress] = useState(0);
  const [showHeaderTitle, setShowHeaderTitle] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<"pages" | "toc" | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  const sortedPages = [...(note?.pages ?? [])].sort(
    (a, b) => a.order - b.order,
  );
  const currentIndex = sortedPages.findIndex(
    (p) => p._id?.toString() === initialPageId,
  );
  const safeIndex = currentIndex === -1 ? 0 : currentIndex;
  const currentPage = sortedPages[safeIndex] as NotionNotePage | undefined;
  const totalPages = sortedPages.length;
  const prevPage = safeIndex > 0 ? sortedPages[safeIndex - 1] : null;
  const nextPage =
    safeIndex < totalPages - 1 ? sortedPages[safeIndex + 1] : null;

  useEffect(() => {
    track("note_view", {
      slug: note.slug,
      title: note.title,
      pageId: initialPageId,
      pageTitle: currentPage?.title ?? "",
    });
  }, [note.slug, note.title, initialPageId, currentPage?.title]);

  useEffect(() => {
    const container = articleRef.current;
    if (!container) return;

    const nodes = container.querySelectorAll<HTMLHeadingElement>(
      "h1[id], h2[id], h3[id]",
    );
    const extracted: TocHeading[] = Array.from(nodes).map((node) => {
      const rawText = (node.textContent ?? "").replace(/#$/, "").trim();
      const level =
        node.tagName === "H1" ? 1 : node.tagName === "H2" ? 2 : 3;
      return {
        id: node.id,
        text: rawText,
        level,
      };
    });

    setHeadings(extracted);
  }, [content, initialPageId]);

  useEffect(() => {
    let frameId = 0;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 450);

      if (titleRef.current) {
        const rect = titleRef.current.getBoundingClientRect();
        setShowHeaderTitle(rect.bottom < 56);
      }

      if (articleRef.current) {
        const rect = articleRef.current.getBoundingClientRect();
        const articleTop = rect.top + scrollY;
        const articleHeight = rect.height;
        const viewportHeight = window.innerHeight;
        const scrollable = Math.max(1, articleHeight - viewportHeight * 0.5);
        const current = Math.min(
          Math.max(scrollY - articleTop + 120, 0),
          scrollable,
        );
        setProgress(Math.round((current / scrollable) * 100));
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobilePanel) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobilePanel(null);
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inHeader = headerRef.current?.contains(target) ?? false;
      const inDrawer = drawerRef.current?.contains(target) ?? false;
      if (!inHeader && !inDrawer) {
        setMobilePanel(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobilePanel]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      {/* Fixed Minimal Top Bar */}
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="-ml-2 gap-1.5 text-muted-foreground hover:text-foreground"
            >
              <Link href="/notes">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Notes</span>
              </Link>
            </Button>

            <span
              aria-hidden={!showHeaderTitle}
              className={cn(
                "truncate text-sm font-medium text-foreground transition-all duration-200",
                showHeaderTitle
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1 opacity-0",
              )}
            >
              {currentPage?.title ?? note.title}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {totalPages > 1 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setMobilePanel((prev) => (prev === "pages" ? null : "pages"))
                }
                aria-label="Notebook pages"
                aria-expanded={mobilePanel === "pages"}
                className={cn(
                  "cursor-pointer gap-1.5",
                  mobilePanel === "pages"
                    ? "bg-accent text-brand"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Layers className="h-4 w-4" />
                <span className="hidden text-xs sm:inline">
                  Pages ({safeIndex + 1}/{totalPages})
                </span>
              </Button>
            )}

            {headings.length >= 2 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  setMobilePanel((prev) => (prev === "toc" ? null : "toc"))
                }
                aria-label="Table of contents"
                aria-expanded={mobilePanel === "toc"}
                className={cn(
                  "cursor-pointer xl:hidden",
                  mobilePanel === "toc"
                    ? "bg-accent text-brand"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <List className="h-4 w-4" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyLink}
              aria-label="Copy note link"
              className="cursor-pointer gap-1.5 text-muted-foreground hover:text-foreground"
            >
              {linkCopied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span className="hidden text-xs sm:inline">Copied</span>
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  <span className="hidden text-xs sm:inline">Share</span>
                </>
              )}
            </Button>
            <ThemeToggle />
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-brand transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Mobile Navbar Dropdown (< md for Pages, < xl for Section Links) */}
        {mobilePanel && (
          <div
            className={cn(
              "max-h-[65vh] overflow-y-auto border-t border-border/70 bg-background/95 shadow-lg backdrop-blur-md",
              mobilePanel === "pages" ? "md:hidden" : "xl:hidden",
            )}
          >
            <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
              {mobilePanel === "pages" && totalPages > 1 && (
                <nav aria-label="Notebook pages">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    <Layers className="h-3.5 w-3.5 text-brand" />
                    Pages ({safeIndex + 1}/{totalPages})
                  </p>
                  <ul className="space-y-1 text-sm">
                    {sortedPages.map((page, index) => {
                      const isCurrent = index === safeIndex;
                      return (
                        <li key={String(page._id)}>
                          <Link
                            href={`/notes/${note.slug}/${page._id}`}
                            onClick={() => setMobilePanel(null)}
                            className={cn(
                              "flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors",
                              isCurrent
                                ? "bg-accent font-semibold text-primary"
                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                            )}
                          >
                            <span className="w-5 shrink-0 font-mono text-xs opacity-60">
                              {index + 1}.
                            </span>
                            <span className="truncate">{page.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              )}

              {mobilePanel === "toc" && headings.length >= 2 && (
                <nav aria-label="Table of contents">
                  <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    <List className="h-3.5 w-3.5 text-brand" />
                    On this page
                  </p>
                  <ul className="space-y-1 text-sm">
                    {(() => {
                      const minLevel = Math.min(
                        ...headings.map((h) => h.level),
                      );
                      return headings.map((heading) => {
                        const depth = heading.level - minLevel;
                        return (
                          <li key={heading.id}>
                            <a
                              href={`#${heading.id}`}
                              onClick={() => setMobilePanel(null)}
                              className={cn(
                                "block rounded-lg px-2 py-1.5 text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground",
                                depth === 0
                                  ? "font-medium"
                                  : depth === 1
                                    ? "pl-5 text-[13px]"
                                    : "pl-8 text-[13px]",
                              )}
                            >
                              {heading.text}
                            </a>
                          </li>
                        );
                      });
                    })()}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Desktop Right Sidebar Drawer for Pages (md+) */}
      {mobilePanel === "pages" && totalPages > 1 && (
        <div className="fixed inset-0 z-50 hidden md:block">
          <div
            aria-hidden="true"
            onClick={() => setMobilePanel(null)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          <aside
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Notebook pages"
            className="fixed inset-y-0 right-0 flex w-80 flex-col border-l border-border bg-background shadow-2xl"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-border/80 px-4">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                <Layers className="h-3.5 w-3.5 text-brand" />
                <span>
                  Pages ({safeIndex + 1}/{totalPages})
                </span>
              </div>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => setMobilePanel(null)}
                aria-label="Close sidebar"
                className="cursor-pointer text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              <nav aria-label="Notebook pages">
                <ul className="space-y-1 text-sm">
                  {sortedPages.map((page, index) => {
                    const isCurrent = index === safeIndex;
                    return (
                      <li key={String(page._id)}>
                        <Link
                          href={`/notes/${note.slug}/${page._id}`}
                          onClick={() => setMobilePanel(null)}
                          className={cn(
                            "flex items-baseline gap-2.5 rounded-lg px-2.5 py-2 leading-snug transition-colors",
                            isCurrent
                              ? "bg-accent font-semibold text-primary"
                              : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
                          )}
                        >
                          <span className="w-5 shrink-0 font-mono text-xs opacity-60">
                            {index + 1}.
                          </span>
                          <span>{page.title}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      )}

      <main className="flex-1 pt-14 pb-20">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl xl:grid xl:max-w-none xl:grid-cols-[minmax(0,48rem)_15rem] xl:items-start xl:justify-between xl:gap-12">
            {/* Left / Main Column */}
            <div className="min-w-0">
              {/* Editorial Note Header */}
              <header>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                    <BookOpen className="h-3.5 w-3.5 text-brand" />
                    {note.title}
                  </span>

                  {totalPages > 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/50"
                      >
                        •
                      </span>
                      <span>
                        Page {safeIndex + 1} of {totalPages}
                      </span>
                    </>
                  )}
                </div>

                <h1
                  ref={titleRef}
                  className="text-2xl font-semibold tracking-tight text-balance text-foreground sm:text-3xl lg:text-4xl"
                >
                  {currentPage?.title ?? note.title}
                </h1>

                <Separator className="mt-7 bg-border/70" />
              </header>

              {/* Note Body */}
              <article ref={articleRef} className="mt-8 min-w-0">
                {content ? (
                  <MarkdownContent markdown={content} />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 p-10 text-center">
                    <FileText className="mb-3 h-7 w-7 text-muted-foreground/50" />
                    <p className="text-sm font-medium text-muted-foreground">
                      This page has no content yet.
                    </p>
                  </div>
                )}

                <Separator className="my-10 bg-border/70" />

                {/* Previous / Next Page Cards */}
                {totalPages > 1 && (
                  <nav
                    aria-label="Notebook page navigation"
                    className="mb-8 grid grid-cols-2 gap-2.5 sm:gap-4"
                  >
                    {prevPage ? (
                      <Link
                        href={`/notes/${note.slug}/${prevPage._id}`}
                        className="group flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card p-3 transition-colors hover:border-brand/60 sm:rounded-2xl sm:p-4"
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
                          <ChevronLeft className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
                          <span>Previous</span>
                        </span>
                        <span className="truncate text-xs font-semibold text-foreground group-hover:text-primary sm:text-sm">
                          {prevPage.title}
                        </span>
                      </Link>
                    ) : (
                      <div />
                    )}

                    {nextPage && (
                      <Link
                        href={`/notes/${note.slug}/${nextPage._id}`}
                        className="group flex min-w-0 flex-col items-end gap-1 rounded-xl border border-border bg-card p-3 text-right transition-colors hover:border-brand/60 sm:rounded-2xl sm:p-4"
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground sm:text-xs">
                          <span>Next</span>
                          <ChevronRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                        </span>
                        <span className="max-w-full truncate text-xs font-semibold text-foreground group-hover:text-primary sm:text-sm">
                          {nextPage.title}
                        </span>
                      </Link>
                    )}
                  </nav>
                )}

                {/* Bottom Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <Button variant="outline" asChild className="gap-2">
                    <Link href="/notes">
                      <ArrowLeft className="h-4 w-4" />
                      Back to all notes
                    </Link>
                  </Button>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      onClick={handleCopyLink}
                      className="cursor-pointer gap-2"
                    >
                      {linkCopied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-500" />
                          Link copied
                        </>
                      ) : (
                        <>
                          <Link2 className="h-4 w-4" />
                          Copy link
                        </>
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={scrollToTop}
                      className="cursor-pointer gap-1.5 text-muted-foreground hover:text-foreground"
                    >
                      <ArrowUp className="h-4 w-4" />
                      Top
                    </Button>
                  </div>
                </div>
              </article>
            </div>

            {/* Desktop Sticky Table of Contents */}
            {headings.length >= 2 && (
              <aside className="hidden xl:sticky xl:top-24 xl:block xl:max-h-[calc(100vh-7.5rem)] xl:overflow-y-auto xl:pr-2">
                <TableOfContents headings={headings} />
              </aside>
            )}
          </div>
        </div>
      </main>

      {/* Floating Back to Top */}
      <Button
        variant="outline"
        size="icon"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={cn(
          "fixed right-5 bottom-5 z-40 size-10 cursor-pointer rounded-full border-border bg-background/90 shadow-md backdrop-blur-sm transition-all duration-200 hover:border-brand/60 hover:text-primary",
          showBackToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0",
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </Button>
    </div>
  );
}

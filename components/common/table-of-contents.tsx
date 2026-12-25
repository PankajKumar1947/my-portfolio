"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, List } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TocHeading {
  id: string;
  text: string;
  level: 1 | 2 | 3;
}

interface TableOfContentsProps {
  headings: TocHeading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!activeId || !navRef.current) return;
    const activeLink = navRef.current.querySelector<HTMLAnchorElement>(
      `a[href="#${CSS.escape(activeId)}"]`,
    );
    activeLink?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  useEffect(() => {
    if (headings.length === 0) return;

    let frameId = 0;

    const updateActiveHeading = () => {
      const elements = headings
        .map((h) => document.getElementById(h.id))
        .filter((el): el is HTMLElement => el !== null);

      if (elements.length === 0) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (atBottom) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      const offset = 128;
      let currentId = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          currentId = el.id;
        } else {
          break;
        }
      }

      setActiveId(currentId);
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [headings]);

  if (headings.length < 2) {
    return null;
  }

  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <nav ref={navRef} aria-label="Table of contents" className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        <List className="h-3.5 w-3.5 text-brand" />
        <span>On this page</span>
      </div>

      <ul className="space-y-1.5 border-l border-border/80 text-sm">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          const depth = heading.level - minLevel;
          return (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                onClick={() => setActiveId(heading.id)}
                className={cn(
                  "-ml-px block border-l-2 py-1 pr-2 leading-snug transition-colors",
                  depth === 0
                    ? "pl-3.5"
                    : depth === 1
                      ? "pl-6 text-[13px]"
                      : "pl-8 text-[13px]",
                  isActive
                    ? "border-brand font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                {heading.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobileTableOfContents({ headings }: TableOfContentsProps) {
  const [open, setOpen] = useState(false);

  if (headings.length < 2) {
    return null;
  }

  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <div className="mb-8 rounded-2xl border border-border bg-card/60 xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-sm font-medium text-foreground"
      >
        <span className="flex items-center gap-2">
          <List className="h-4 w-4 text-brand" />
          Table of contents
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-muted-foreground transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      {open && (
        <ul className="space-y-1 border-t border-border/70 px-4 py-3 text-sm">
          {headings.map((heading) => {
            const depth = heading.level - minLevel;
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-md py-1 text-muted-foreground transition-colors hover:text-foreground",
                    depth === 0
                      ? "font-medium"
                      : depth === 1
                        ? "pl-4 text-[13px]"
                        : "pl-7 text-[13px]",
                  )}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

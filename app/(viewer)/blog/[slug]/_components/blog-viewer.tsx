"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUp,
  Calendar,
  Check,
  Clock3,
  Github,
  Link2,
  Linkedin,
  List,
  Twitter,
} from "lucide-react";
import { track } from "@vercel/analytics";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { profile } from "@/config";
import { articlePreviews } from "@/lib/content/blog";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/notion.types";
import { MarkdownContent } from "@/components/common/markdown-content";
import {
  TableOfContents,
  type TocHeading,
} from "@/components/common/table-of-contents";

interface BlogViewerProps {
  post: BlogPost;
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const authorSocials = [
  { icon: Github, href: profile.socials.github, label: "GitHub" },
  { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: profile.socials.twitter, label: "Twitter" },
];

export function BlogViewer({ post }: BlogViewerProps) {
  const articleRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [progress, setProgress] = useState(0);
  const [showHeaderTitle, setShowHeaderTitle] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const preview = articlePreviews[post.slug];
  const displayTitle = post.title || preview?.title || "";
  const markdownContent = post.content?.markdown || "";

  useEffect(() => {
    track("blog_view", {
      slug: post.slug,
      title: post.title,
    });
  }, [post.slug, post.title]);

  useEffect(() => {
    const container = articleRef.current;
    if (!container) return;

    const nodes = container.querySelectorAll<HTMLHeadingElement>(
      "h1[id], h2[id], h3[id]",
    );
    const extracted: TocHeading[] = Array.from(nodes).map((node) => {
      // Strip the trailing '#' autolink character if present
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
  }, [markdownContent]);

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
        const current = Math.min(Math.max(scrollY - articleTop + 120, 0), scrollable);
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
    if (!mobileTocOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileTocOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileTocOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [mobileTocOpen]);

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
              <Link href="/blog">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Blog</span>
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
              {displayTitle}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            {headings.length >= 2 && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                aria-label="Table of contents"
                aria-expanded={mobileTocOpen}
                className={cn(
                  "cursor-pointer xl:hidden",
                  mobileTocOpen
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
              aria-label="Copy article link"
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
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent"
        >
          <div
            className="h-full bg-brand transition-[width] duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Responsive Section Links Dropdown */}
        {mobileTocOpen && headings.length >= 2 && (
          <div className="max-h-[65vh] overflow-y-auto border-t border-border/70 bg-background/95 px-4 py-3 shadow-lg backdrop-blur-md sm:px-6 xl:hidden">
            <nav aria-label="Table of contents">
              <p className="mb-2 flex items-center gap-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                <List className="h-3.5 w-3.5 text-brand" />
                On this page
              </p>
              <ul className="space-y-1 text-sm">
                {(() => {
                  const minLevel = Math.min(...headings.map((h) => h.level));
                  return headings.map((heading) => {
                    const depth = heading.level - minLevel;
                    return (
                      <li key={heading.id}>
                        <a
                          href={`#${heading.id}`}
                          onClick={() => setMobileTocOpen(false)}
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
          </div>
        )}
      </header>

      <main className="flex-1 pt-14 pb-20">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
          <div className="mx-auto max-w-3xl xl:grid xl:max-w-none xl:grid-cols-[minmax(0,48rem)_15rem] xl:items-start xl:justify-between xl:gap-12">
            {/* Left / Main Column: Header, Cover, Article, Author, Bottom Nav */}
            <div className="min-w-0">
              {/* Editorial Article Header */}
              <header>
                <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-sm text-muted-foreground">
                  <time
                    dateTime={post.publishedAt}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Calendar className="h-3.5 w-3.5 text-brand" />
                    {dateFormat.format(new Date(post.publishedAt))}
                  </time>

                  {post.readTimeInMinutes > 0 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-muted-foreground/50"
                      >
                        •
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 className="h-3.5 w-3.5 text-brand" />
                        {post.readTimeInMinutes} min read
                      </span>
                    </>
                  )}
                </div>

                <h1
                  ref={titleRef}
                  className="text-3xl font-bold tracking-tight text-balance text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
                >
                  {displayTitle}
                </h1>

                <Separator className="mt-8 bg-border/70" />
              </header>

              {/* Cover Image */}
              {post.coverImage?.url && (
                <div className="mt-8">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/70 bg-muted/30 shadow-sm">
                    <Image
                      src={post.coverImage.url}
                      alt={displayTitle}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              )}

              {/* Article Body */}
              <article ref={articleRef} className="mt-9 min-w-0">
                <MarkdownContent markdown={markdownContent} />

                <Separator className="my-12 bg-border/70" />

                {/* Author Card */}
                <section
                  aria-label="About the author"
                  className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-card p-6 text-center sm:flex-row sm:items-start sm:p-7 sm:text-left"
                >
                  <Avatar className="h-16 w-16 shrink-0 border border-border">
                    <AvatarImage
                      src={profile.profileImage}
                      alt={profile.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-xl font-bold text-primary uppercase">
                      {profile.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
                      <div>
                        <h2 className="text-lg font-semibold text-foreground">
                          {profile.name}
                        </h2>
                        <p className="text-xs font-medium text-primary">
                          {profile.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        {authorSocials.map(({ icon: Icon, href, label }) => (
                          <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        ))}
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {profile.bio}
                    </p>
                  </div>
                </section>

                {/* Bottom Navigation */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <Button variant="outline" asChild className="gap-2">
                    <Link href="/blog">
                      <ArrowLeft className="h-4 w-4" />
                      Back to all articles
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

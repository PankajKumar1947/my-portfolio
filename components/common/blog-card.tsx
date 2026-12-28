import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Clock3,
  Cloud,
} from "lucide-react";
import { siNextdotjs, siNodedotjs, siTrpc, siTypescript } from "simple-icons";
import { Card, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { articlePreviews, blogContent } from "@/lib/content/blog";
import type { BlogPost } from "@/types/notion.types";
import { cn } from "@/lib/utils";

const covers = {
  next: { color: "bg-cover-ink", logo: siNextdotjs },
  cloud: { color: "bg-cover-amber", icon: Cloud },
  ai: { color: "bg-cover-violet", icon: BrainCircuit },
  node: { color: "bg-cover-green", logo: siNodedotjs },
  trpc: { color: "bg-cover-teal", logo: siTrpc },
  typescript: { color: "bg-cover-blue", logo: siTypescript },
  default: { color: "bg-cover-ink", icon: BookOpen },
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const layout =
  "grid h-full grid-cols-[4rem_1fr] items-start gap-4 rounded-2xl border-0 p-3 shadow-none dark:border sm:grid-cols-[7rem_1fr] sm:items-stretch sm:gap-4";
const coverSize = "aspect-square rounded-xl sm:aspect-auto sm:min-h-36";

function ArticleCover({ topic }: { topic: keyof typeof covers }) {
  const cover = covers[topic];
  return (
    <div
      aria-hidden="true"
      className={cn(
        coverSize,
        cover.color,
        "relative isolate grid place-items-center overflow-hidden text-cover-foreground",
      )}
    >
      <svg
        viewBox="0 0 128 180"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 -z-10 size-full fill-none stroke-current opacity-30"
      >
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={`M-5 ${18 + i * 4} Q${65 + i * 4} ${38 + i * 3} 140 ${-50 + i * 4} M-10 ${180 + i * 4} Q${55 + i * 3} ${96 + i * 4} 140 ${118 + i * 4}`}
          />
        ))}
      </svg>
      {"logo" in cover ? (
        <svg viewBox="0 0 24 24" className="size-7 fill-current sm:size-12">
          <path d={cover.logo.path} />
        </svg>
      ) : (
        <cover.icon className="size-8 sm:size-14" strokeWidth={1.6} />
      )}
    </div>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  const preview = articlePreviews[post.slug];
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-primary"
    >
      <Card
        className={cn(
          layout,
          "transition-colors group-hover:border-brand/60 group-focus-visible:border-brand",
        )}
      >
        <ArticleCover topic={preview?.cover ?? "default"} />
        <div className="flex min-w-0 flex-col gap-2 py-1 pr-1 sm:pr-2">
          <h2 className="text-base font-semibold wrap-anywhere text-balance transition-colors group-hover:text-primary sm:text-lg">
            {preview?.title ?? post.title}
          </h2>
          {post.brief && (
            <CardDescription className="line-clamp-3 leading-relaxed tracking-wide">
              {post.brief}
            </CardDescription>
          )}
          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 text-sm text-muted-foreground">
            <time dateTime={post.publishedAt}>
              {dateFormat.format(new Date(post.publishedAt))}
            </time>
            {post.readTimeInMinutes > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Clock3 aria-hidden="true" size={15} />
                {post.readTimeInMinutes} {blogContent.readingTime}
              </span>
            )}
            <ArrowUpRight
              aria-hidden="true"
              className="ml-auto size-5 text-primary motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </Card>
    </Link>
  );
}

export function BlogCardSkeleton() {
  return (
    <Card aria-hidden="true" className={layout}>
      <Skeleton className={coverSize} />
      <div className="flex flex-col gap-4 py-2">
        <Skeleton className="h-6 w-5/6" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="mt-auto h-5 w-2/3" />
      </div>
    </Card>
  );
}

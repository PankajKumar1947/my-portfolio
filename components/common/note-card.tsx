import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Boxes,
  BrainCircuit,
  CodeXml,
  Container,
  GraduationCap,
  Layers,
  Smartphone,
} from "lucide-react";
import type { NoteSummary } from "@/types/notion.types";

const covers = [
  { pattern: /docker/i, icon: Container, color: "from-sky-400 to-blue-600" },
  {
    pattern: /mobile|expo/i,
    icon: Smartphone,
    color: "from-violet-400 to-indigo-600",
  },
  { pattern: /next/i, icon: Layers, color: "from-stone-600 to-neutral-900" },
  { pattern: /c\+\+/i, icon: Boxes, color: "from-teal-400 to-teal-700" },
  {
    pattern: /learning/i,
    icon: GraduationCap,
    color: "from-orange-400 to-orange-700",
  },
  {
    pattern: /\bai\b/i,
    icon: BrainCircuit,
    color: "from-rose-400 to-rose-700",
  },
  { pattern: /script/i, icon: CodeXml, color: "from-amber-400 to-amber-600" },
];

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function NoteCard({ note }: { note: NoteSummary }) {
  const { icon: Icon, color } = covers.find((cover) =>
    cover.pattern.test(note.title),
  ) ?? {
    icon: BookOpen,
    color: "from-orange-400 to-orange-600",
  };
  const content = (
    <>
      <span
        aria-hidden="true"
        className={`relative grid h-17 w-13 shrink-0 -rotate-3 place-items-center rounded-l-sm rounded-r-lg bg-linear-to-br pl-1 text-white shadow-md ring-1 ring-black/10 ring-inset motion-safe:transition-transform group-hover:rotate-0 sm:h-20 sm:w-16 ${color}`}
      >
        <span className="absolute inset-y-0 left-1 w-1 border-x border-l-black/15 border-r-white/25 bg-black/10" />
        <Icon size={26} strokeWidth={1.7} />
        <span className="absolute inset-x-1 bottom-0.5 h-1 rounded-r-full border-y border-black/15 bg-[#fff8ea]" />
      </span>
      <div className="min-w-0 grow">
        <h2 className="text-lg leading-tight font-semibold tracking-[-.04em] text-balance group-hover:text-primary sm:text-[22px]">
          {note.title}
        </h2>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground sm:text-sm">
          <span>
            {note.pageCount} {note.pageCount === 1 ? "page" : "pages"}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={note.createdAt}>
            {dateFormat.format(new Date(note.createdAt))}
          </time>
        </p>
      </div>
      {note.firstPageId && (
        <ArrowUpRight
          aria-hidden="true"
          size={20}
          className="shrink-0 text-muted-foreground group-hover:text-primary"
        />
      )}
    </>
  );
  const layout =
    "flex items-center gap-4 rounded-2xl border bg-card p-4 sm:gap-6 sm:p-6";
  return note.firstPageId ? (
    <Link
      href={`/notes/${note.slug}/${note.firstPageId}`}
      prefetch={false}
      className={`group ${layout} transition-colors hover:border-primary/50 focus-visible:outline-2 focus-visible:outline-primary`}
    >
      {content}
    </Link>
  ) : (
    <div className={layout}>{content}</div>
  );
}

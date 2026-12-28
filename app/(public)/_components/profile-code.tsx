"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { experiences, profile, projects } from "@/config";
import { cn } from "@/lib/utils";

function CodeLine({
  number,
  children,
}: {
  number: number;
  children: React.ReactNode;
}) {
  return (
    <span
      data-line={number}
      className="relative block pl-[2.3em] whitespace-pre before:absolute before:left-0 before:w-[2.3em] before:text-center before:text-[#929297] before:select-none before:content-[attr(data-line)] sm:pl-[2.6em] sm:before:w-[2.6em]"
    >
      {children}
    </span>
  );
}

function TerminalHeader({
  filename,
  onCopy,
  status,
}: {
  filename: string;
  onCopy?: () => void;
  status?: string;
}) {
  return (
    <div className="relative flex h-9 items-center justify-center border-b border-white/8 text-xs font-medium text-[#c9c9cb]">
      <span
        className="absolute left-3.5 flex gap-1.5 *:size-2.5 *:rounded-full"
        aria-hidden="true"
      >
        <i className="bg-[#ff6159]" />
        <i className="bg-[#ffbd44]" />
        <i className="bg-[#28c941]" />
      </span>
      <span className="flex items-center gap-1.5">
        <b className="text-[11px] text-[#75baff]">TS</b> {filename}
      </span>
      {onCopy && status && (
        <button
          type="button"
          onClick={onCopy}
          aria-label="Copy code"
          title="Copy code"
          className="absolute right-2.5 cursor-pointer p-1.5 text-[#c9c9cb] transition-colors hover:text-white"
        >
          {status === "Copied" ? <Check size={15} /> : <Copy size={15} />}
          <span
            role="status"
            className={
              status === "Copy code"
                ? "sr-only"
                : "absolute top-1.5 right-full rounded bg-black px-2 text-xs leading-6 whitespace-nowrap"
            }
          >
            {status}
          </span>
        </button>
      )}
    </div>
  );
}

const terminalSurface =
  "rounded-2xl dark:border dark:border-[#161617] bg-linear-125 from-[#29292b] to-[#19191b] text-left shadow-[0_24px_48px_-18px_rgba(0,0,0,0.28),inset_0_1px_1px_#ffffff22] dark:shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65),inset_0_1px_1px_#ffffff22]";

const slideLabels = ["pankaj.ts", "experience.ts", "projects.ts"];

export function ProfileCode() {
  const codeRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("Copy code");
  const [activeSlide, setActiveSlide] = useState(0);

  const latestExp = experiences[0];
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
  const extraProjectsCount = Math.max(
    0,
    projects.length - featuredProjects.length,
  );

  async function copy() {
    try {
      const text = codeRef.current?.innerText || codeRef.current?.textContent || "";
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy");
    }
    setTimeout(() => setStatus("Copy code"), 2200);
  }

  function handleCarouselScroll() {
    const el = carouselRef.current;
    if (!el) return;
    const step = el.scrollWidth / slideLabels.length;
    if (step > 0) {
      const idx = Math.min(
        slideLabels.length - 1,
        Math.max(0, Math.round(el.scrollLeft / step)),
      );
      setActiveSlide(idx);
    }
  }

  function scrollToSlide(index: number) {
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
    setActiveSlide(index);
  }

  const pankajCard = (attachRef: boolean) => (
    <div className={`relative z-20 w-full ${terminalSurface}`}>
      <TerminalHeader filename="pankaj.ts" onCopy={copy} status={status} />
      <code
        ref={attachRef ? codeRef : undefined}
        className="block overflow-x-auto py-4 pr-3 font-mono text-[12px] leading-[1.75] text-[#eeeef0] sm:py-5 sm:text-[13.5px]"
      >
        <CodeLine number={1}>
          <span className="text-[#ff9970]">const</span>{" "}
          <span className="text-[#92c8ff]">developer</span> = {"{"}
        </CodeLine>
        <CodeLine number={2}>
          {"  "}name:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.name}&quot;</span>,
        </CodeLine>
        <CodeLine number={3}>
          {"  "}role:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.tagline}&quot;</span>,
        </CodeLine>
        <CodeLine number={4}>
          {"  "}location:{" "}
          <span className="text-[#b4d99d]">&quot;{profile.location}&quot;</span>,
        </CodeLine>
        <CodeLine number={5}>
          {"  "}stack: [
          <span className="text-[#b4d99d]">&quot;Next.js&quot;</span>,{" "}
          <span className="text-[#b4d99d]">&quot;NestJS&quot;</span>,{" "}
          <span className="text-[#b4d99d]">&quot;TS&quot;</span>],
        </CodeLine>
        <CodeLine number={6}>
          {"  "}focus:{" "}
          <span className="text-[#b4d99d]">&quot;AI-agentic apps&quot;</span>,
        </CodeLine>
        <CodeLine number={7}>
          {"  "}openToWork: <span className="text-[#cba7ff]">true</span>,
        </CodeLine>
        <CodeLine number={8}>
          {"};"}
          <i
            aria-hidden="true"
            className="ml-0.75 inline-block h-[1.1em] w-0.5 bg-brand align-[-.18em]"
          />
        </CodeLine>
      </code>
    </div>
  );

  const experienceCard = (
    <a
      href="#experience"
      className={`group relative z-10 block min-w-0 transition-transform duration-200 hover:-translate-y-0.5 ${terminalSurface}`}
    >
      <TerminalHeader filename="experience.ts" />
      <code className="block overflow-x-auto py-4 pr-3 font-mono text-[11px] leading-[1.8] text-[#eeeef0] sm:py-5 sm:text-[11.5px]">
        <CodeLine number={1}>
          <span className="text-[#ff9970]">const</span>{" "}
          <span className="text-[#92c8ff]">exp</span> = {"{"}
        </CodeLine>
        <CodeLine number={2}>
          {"  "}role:{" "}
          <span className="text-[#b4d99d]">
            &quot;{latestExp?.role ?? "Software Developer"}&quot;
          </span>
          ,
        </CodeLine>
        <CodeLine number={3}>
          {"  "}at:{" "}
          <span className="text-[#b4d99d]">&quot;Plantroot Nextgen&quot;</span>,
        </CodeLine>
        <CodeLine number={4}>
          {"  "}period:{" "}
          <span className="text-[#b4d99d]">
            &quot;{latestExp?.duration ?? "Aug 2025 — Present"}&quot;
          </span>
          ,
        </CodeLine>
        <CodeLine number={5}>
          {"  "}tenure:{" "}
          <span className="text-[#b4d99d]">
            &quot;{profile.yearsOfExperience} years&quot;
          </span>
          ,
        </CodeLine>
        <CodeLine number={6}>
          {"  "}roles: <span className="text-[#cba7ff]">{experiences.length}</span>
          ,
        </CodeLine>
        <CodeLine number={7}>{"};"}</CodeLine>
      </code>
    </a>
  );

  const projectsCard = (
    <Link
      href="/projects"
      className={`group relative z-10 block min-w-0 transition-transform duration-200 hover:-translate-y-0.5 ${terminalSurface}`}
    >
      <TerminalHeader filename="projects.ts" />
      <code className="block overflow-x-auto py-4 pr-3 font-mono text-[11px] leading-[1.8] text-[#eeeef0] sm:py-5 sm:text-[11.5px]">
        <CodeLine number={1}>
          <span className="text-[#ff9970]">const</span>{" "}
          <span className="text-[#92c8ff]">shipped</span> = {"{"}
        </CodeLine>
        <CodeLine number={2}>
          {"  "}featured: [
          {featuredProjects.map((project, idx) => (
            <span key={project._id}>
              <span className="text-[#b4d99d]">&quot;{project.title}&quot;</span>
              {idx < featuredProjects.length - 1 ? ", " : ""}
            </span>
          ))}
          ],
        </CodeLine>
        <CodeLine number={3}>
          {"  "}domains: [<span className="text-[#b4d99d]">&quot;Web&quot;</span>
          , <span className="text-[#b4d99d]">&quot;Mobile&quot;</span>,{" "}
          <span className="text-[#b4d99d]">&quot;AI&quot;</span>],
        </CodeLine>
        <CodeLine number={4}>
          {"  "}total: <span className="text-[#cba7ff]">{projects.length}</span>
          ,{" "}
          <span className="text-[#929297]">
            {"// "}+{extraProjectsCount} more
          </span>
        </CodeLine>
        <CodeLine number={5}>
          {"  "}stack: [<span className="text-[#b4d99d]">&quot;Next.js&quot;</span>
          , <span className="text-[#b4d99d]">&quot;NestJS&quot;</span>],
        </CodeLine>
        <CodeLine number={6}>
          {"  "}live: <span className="text-[#cba7ff]">true</span>,
        </CodeLine>
        <CodeLine number={7}>{"};"}</CodeLine>
      </code>
    </Link>
  );

  return (
    <div className="relative w-full min-w-0">
      {/* Mobile swipeable carousel */}
      <div className="sm:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="-mx-2 flex snap-x snap-mandatory gap-3 overflow-x-auto px-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="w-[88%] shrink-0 snap-center">{pankajCard(false)}</div>
          <div className="w-[88%] shrink-0 snap-center">{experienceCard}</div>
          <div className="w-[88%] shrink-0 snap-center">{projectsCard}</div>
        </div>

        <div
          role="tablist"
          aria-label="Hero code cards"
          className="mt-3 flex items-center justify-center gap-2"
        >
          {slideLabels.map((label, idx) => (
            <button
              key={label}
              type="button"
              role="tab"
              aria-selected={activeSlide === idx}
              aria-label={`Show ${label}`}
              onClick={() => scrollToSlide(idx)}
              className={cn(
                "h-1.5 cursor-pointer rounded-full transition-all duration-200",
                activeSlide === idx
                  ? "w-5 bg-brand"
                  : "w-1.5 bg-border hover:bg-muted-foreground/50",
              )}
            />
          ))}
        </div>
      </div>

      {/* Desktop / Tablet pyramid layout */}
      <div className="hidden sm:block">
        <div className="mx-auto w-[72%]">{pankajCard(true)}</div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          {experienceCard}
          {projectsCard}
        </div>
      </div>
    </div>
  );
}

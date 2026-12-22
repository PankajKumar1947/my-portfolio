import { ArrowUpRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IProject } from "@/types/project.types";

export function ProjectCard({
  project,
  layout,
  children,
}: {
  project: IProject;
  layout: "tall" | "pair" | "wide";
  children: React.ReactNode;
}) {
  return (
    <article
      className={cn(
        "grid min-w-0 grid-rows-[210px_auto] rounded-3xl border bg-card p-2.5 wrap-anywhere",
        "min-[680px]:grid-cols-[38%_1fr] min-[680px]:grid-rows-[auto]",
        layout === "tall" &&
          "min-[1050px]:row-span-2 min-[1050px]:grid-cols-1 min-[1050px]:grid-rows-[minmax(240px,1fr)_auto]",
        layout === "pair" &&
          "min-[1050px]:grid-cols-1 min-[1050px]:grid-rows-[240px_auto]",
      )}
    >
      {children}
      <div
        className={cn(
          "flex min-w-0 flex-col items-start p-3.5 pt-5 min-[680px]:p-4.5 min-[680px]:pl-7",
          layout === "tall" && "min-[1050px]:p-5 min-[1050px]:pt-7",
        )}
      >
        <h3 className="text-3xl font-semibold tracking-[-.05em]">
          {project.title}
        </h3>
        <p className="mt-3 grow leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <p className="mt-5 font-mono text-xs leading-6 text-muted-foreground">
          {project.tags.join(" · ")}
        </p>
        <div className="mt-6 flex w-full gap-6 border-t pt-5 text-sm font-medium">
          {project.liveUrl && (
            <a
              className="flex items-center gap-2 text-primary hover:underline"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
          {project.githubUrl && (
            <a
              className="flex items-center gap-2 hover:text-primary"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={16} /> Source code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

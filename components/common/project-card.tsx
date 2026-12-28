import { projectLabels } from "@/lib/content/projects";
import { ArrowUpRight, Download, Github } from "lucide-react";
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
        "grid min-w-0 grid-rows-[180px_auto] rounded-3xl bg-card dark:border p-2.5 wrap-anywhere",
        "min-[680px]:grid-cols-[38%_1fr] min-[680px]:grid-rows-[auto]",
        layout === "tall" &&
          "min-[1050px]:row-span-2 min-[1050px]:grid-cols-1 min-[1050px]:grid-rows-[minmax(240px,1fr)_auto]",
        layout === "pair" &&
          "min-[1050px]:grid-cols-1 min-[1050px]:grid-rows-[210px_auto]",
      )}
    >
      {children}
      <div
        className={cn(
          "flex min-w-0 flex-col items-start p-3.5 pt-5 min-[680px]:p-4.5 min-[680px]:pl-7",
          layout === "tall" && "min-[1050px]:p-5 min-[1050px]:pt-7",
        )}
      >
        <h3 className="text-xl font-semibold sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 grow text-sm text-muted-foreground leading-relaxed tracking-wide">
          {project.description}
        </p>
        {project.tags.length > 0 && (
          <p className="mt-4 font-mono text-sm text-muted-foreground">
            {project.tags.join(" · ")}
          </p>
        )}
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectLinks({ project }: { project: IProject }) {
  const links = [
    { url: project.liveUrl, label: projectLabels.live, icon: ArrowUpRight },
    {
      url: project.websiteUrl,
      label: projectLabels.website,
      icon: ArrowUpRight,
    },
    { url: project.downloadUrl, label: projectLabels.download, icon: Download },
    { url: project.githubUrl, label: projectLabels.source, icon: Github },
  ].filter((link) => link.url);

  if (!links.length) return null;
  return (
    <div className="mt-4 flex w-full flex-wrap gap-x-6 gap-y-3 border-t pt-4 text-sm font-medium">
      {links.map(({ url, label, icon: Icon }) => (
        <a
          key={label}
          className={cn(
            "flex items-center gap-2 hover:underline",
            Icon === Github
              ? "flex-row-reverse hover:text-primary"
              : "text-primary",
          )}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {label} <Icon size={16} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

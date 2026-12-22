import { ProjectCard } from "@/components/common/project-card";
import type { IProject } from "@/types/project.types";
import { ProjectArt } from "./project-art";
import { cn } from "@/lib/utils";

export function ProjectGrid({ projects }: { projects: IProject[] }) {
  const groups = [];
  for (let i = 0; i < projects.length; i += 3) {
    groups.push(projects.slice(i, i + 3));
  }

  return (
    <div className="grid gap-5">
      {groups.map((group) => (
        <div
          className={cn(
            "grid gap-5",
            group.length === 3 && [
              "min-[1050px]:grid-cols-[36%_minmax(0,1fr)]",
              "min-[1050px]:even:grid-cols-[minmax(0,1fr)_36%]",
              "min-[1050px]:even:[&>:first-child]:col-start-2 min-[1050px]:even:[&>:first-child]:row-start-1",
            ],
            group.length === 2 && "min-[1050px]:grid-cols-2",
          )}
          key={group[0]._id}
        >
          {group.map((project, index) => (
            <ProjectCard
              key={project._id}
              project={project}
              layout={
                group.length === 2
                  ? "pair"
                  : group.length === 3 && index === 0
                    ? "tall"
                    : "wide"
              }
            >
              <ProjectArt id={project._id} title={project.title} />
            </ProjectCard>
          ))}
        </div>
      ))}
    </div>
  );
}

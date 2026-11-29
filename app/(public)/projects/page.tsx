import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ProjectListWithFilter } from "./_components/project-list-with-filter";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";

export const metadata: Metadata = {
  title: siteConfig.projects.title,
  description: siteConfig.projects.description,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title={siteConfig.projects.title}
        subtitle={siteConfig.projects.description}
        gradient
      />

      <div className="mx-auto max-w-(--max-width) px-4 pb-20 sm:px-6 lg:px-8">
        <ProjectListWithFilter projects={projects} />
      </div>
    </>
  );
}

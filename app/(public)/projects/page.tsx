import type { Metadata } from "next";
import { PageHeader } from "@/components/common/page-header";
import { ProjectListWithFilter } from "./_components/project-list-with-filter";
import { projects, siteConfig } from "@/config";

export const metadata: Metadata = {
  title: `My ${siteConfig.projects.title}`,
  description: siteConfig.projects.description,
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title={siteConfig.projects.title}
        subtitle={siteConfig.projects.description}
        prefix="My"
      />

      <div className="mx-auto max-w-(--max-width) px-4 pb-20 sm:px-6 lg:px-8">
        <ProjectListWithFilter projects={projects} />
      </div>
    </>
  );
}

/** ============================================================
 * Projects — edit data/projects.json to update your portfolio.
 * No backend or database required.
 * ============================================================ */

import projectData from "../data/projects.json";
import type { IProject } from "@/types/project.types";

export const projects: IProject[] = projectData.map((project) => ({
  _id: project.id,
  title: project.title,
  description: project.description,
  tags: project.tags,
  githubUrl: project.githubUrl || undefined,
  liveUrl: project.liveUrl || undefined,
  featured: project.featured ?? false,
}));

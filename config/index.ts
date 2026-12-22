import profileData from "@/data/identity.json";
import siteData from "@/data/site.json";
import resumeData from "@/data/resume.json";
import projectsData from "@/data/projects.json";
import type { SkillCategory, Experience, Education } from "@/types/resume.types";
import type { IProject } from "@/types/project.types";

export const profile = profileData;

export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  name: `${profileData.name} | Full Stack Developer`,
  ...siteData,
};

export const skillCategories = resumeData.skillCategories as SkillCategory[];
export const experiences = resumeData.experiences as Experience[];
export const educations = resumeData.educations as Education[];

export const projects: IProject[] = projectsData.map((project) => ({
  _id: project.id,
  title: project.title,
  description: project.description,
  tags: project.tags?.split(",").map((tag) => tag.trim()).filter(Boolean) ?? [],
  appTypes: project.appTypes ?? [],
  githubUrl: project.githubUrl || undefined,
  liveUrl: project.liveUrl || undefined,
  websiteUrl: project.websiteUrl || undefined,
  downloadUrl: project.downloadUrl || undefined,
  featured: project.featured ?? false,
}));

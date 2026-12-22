export interface IProject {
  _id: string;
  title: string;
  description: string;
  tags: string[];
  appTypes: string[];
  githubUrl?: string;
  liveUrl?: string;
  websiteUrl?: string;
  downloadUrl?: string;
  featured: boolean;
}

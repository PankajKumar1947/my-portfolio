export const blogContent = {
  prefix: "My",
  title: "Blog",
  subtitle:
    "Insights and tutorials on modern web development, sharing my journey and learnings.",
  description: "Read my latest articles and thoughts on web development.",
  empty: "No articles yet.",
  readingTime: "min read",
  more: "Load more articles",
} as const;

export const blogBatchSize = 10;

interface ArticlePreview {
  title: string;
  summary: string;
  minutes: number;
  cover: "next" | "cloud" | "ai" | "node" | "trpc" | "typescript";
}

// Local previews for published articles without Notion summaries.
// Reading estimates match the article viewer at the time of publication.
export const articlePreviews: Partial<Record<string, ArticlePreview>> = {
  "cms-in-nextjs-with-vercel-blob": {
    title: "Building a CMS with Next.js and Vercel Blob",
    summary:
      "Build an admin panel that saves text and images without a database.",
    minutes: 5,
    cover: "next",
  },
  "aws-s3-cloudfront-nextjs-guide": {
    title: "Deploying Next.js to S3 and CloudFront",
    summary:
      "Publish a static site from GitHub Actions using OIDC and a private S3 bucket.",
    minutes: 6,
    cover: "cloud",
  },
  "how-chatgpt-understands-your-questions": {
    title: "How ChatGPT understands your questions",
    summary:
      "What a large language model learns from text and how it uses your prompt.",
    minutes: 6,
    cover: "ai",
  },
  "nodejs-deployment-on-vps-with-github-action": {
    title: "Deploying Node.js to a VPS with GitHub Actions",
    summary: "Run a Node.js app in Docker and automate updates to your server.",
    minutes: 5,
    cover: "node",
  },
  trpc: {
    title: "Type-safe APIs with tRPC",
    summary: "Keep client and server types in sync with TypeScript inference.",
    minutes: 3,
    cover: "trpc",
  },
  "how-to-setup-typescript": {
    title: "Setting up TypeScript",
    summary:
      "Start a Node.js project, install TypeScript, and configure the compiler.",
    minutes: 2,
    cover: "typescript",
  },
};

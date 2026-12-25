import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogViewer } from "./_components/blog-viewer";
import { getNotionPost, getNotionPosts } from "@/services/notion.service";
import type { BlogPost } from "@/types/notion.types";
import { profile } from "@/config";

export const revalidate = 60;

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

const fetchBlog = cache(async (slug: string): Promise<BlogPost | null> => {
  return getNotionPost(slug);
});

export async function generateStaticParams() {
  const posts = await getNotionPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlog(slug);

  if (!post) {
    return { title: "Blog Post Not Found" };
  }

  const title = post.title;
  const description = post.brief;

  return {
    title: `${title} | Blog`,
    description,
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [profile.name],
      images: post.coverImage?.url ? [post.coverImage.url] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.coverImage?.url ? [post.coverImage.url] : [],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;
  const post = await fetchBlog(slug);

  if (!post) {
    notFound();
  }

  return <BlogViewer post={post} />;
}



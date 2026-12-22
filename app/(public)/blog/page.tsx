import type { Metadata } from "next";
import { BlogCard } from "@/components/common/blog-card";
import { InfiniteBlogs } from "@/components/common/infinite-blogs";
import { getNotionPosts } from "@/services/notion.service";
import { blogBatchSize, blogContent } from "@/lib/content/blog";
import { BlogLayout } from "./_components/blog-layout";

export const revalidate = 60;

export const metadata: Metadata = {
  title: `${blogContent.prefix} ${blogContent.title}`,
  description: blogContent.description,
};

export default async function BlogPage() {
  const posts = await getNotionPosts();
  return (
    <BlogLayout>
      {posts.length > 0 ? (
        <InfiniteBlogs batchSize={blogBatchSize} moreLabel={blogContent.more}>
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </InfiniteBlogs>
      ) : (
        <p className="col-span-full py-16 text-center text-muted-foreground">
          {blogContent.empty}
        </p>
      )}
    </BlogLayout>
  );
}
